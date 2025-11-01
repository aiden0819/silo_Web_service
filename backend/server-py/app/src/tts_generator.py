# To run this code you need to install the following dependencies:
# pip install google-genai

import base64
import mimetypes
import struct
from google import genai
from google.genai import types


class TTSGenerator:
    def __init__(self, api_key: str | None = None, model: str = "gemini-2.5-pro-preview-tts", voice_name: str = "Kore"):
        self.api_key = api_key
        if not self.api_key:
            raise ValueError("GEMINI_API_KEY is not set. Provide api_key or set GEMINI_API_KEY env var.")
        self.model = model
        self.voice_name = voice_name
        self.client = genai.Client(api_key=self.api_key)

    def generate(self, subject: str, user_id: str) -> str:
        contents = [
            types.Content(
                role="user",
                parts=[
                    types.Part.from_text(text=f'''천천히 또박또박 : {subject}'''),
                ],
            ),
        ]
        generate_content_config = types.GenerateContentConfig(
            temperature=1,
            response_modalities=[
                "audio",
            ],
            speech_config=types.SpeechConfig(
                voice_config=types.VoiceConfig(
                    prebuilt_voice_config=types.PrebuiltVoiceConfig(
                        voice_name=self.voice_name
                    )
                )
            ),
        )

        saved_path: str | None = None
        for chunk in self.client.models.generate_content_stream(
            model=self.model,
            contents=contents,
            config=generate_content_config,
        ):
            if (
                chunk.candidates is None
                or chunk.candidates[0].content is None
                or chunk.candidates[0].content.parts is None
            ):
                continue
            if chunk.candidates[0].content.parts[0].inline_data and chunk.candidates[0].content.parts[0].inline_data.data:
                inline_data = chunk.candidates[0].content.parts[0].inline_data
                data_buffer = inline_data.data
                file_extension = mimetypes.guess_extension(inline_data.mime_type)
                if file_extension is None:
                    file_extension = ".wav"
                    data_buffer = self.convert_to_wav(inline_data.data, inline_data.mime_type)
                # Default to .wav if mime can't map
                if not file_extension:
                    file_extension = ".wav"
                file_name = f"./{user_id}_{subject}{file_extension}"
                self.save_binary_file(file_name, data_buffer)
                saved_path = file_name
            else:
                # Text parts (e.g., logs) are printed
                if getattr(chunk, "text", None):
                    print(chunk.text)

        if not saved_path:
            raise RuntimeError("No audio data was received from the model.")
        return saved_path

    @staticmethod
    def save_binary_file(file_name: str, data: bytes):
        f = open(file_name, "wb")
        f.write(data)
        f.close()
        print(f"File saved to to: {file_name}")

    def convert_to_wav(self, audio_data: bytes, mime_type: str) -> bytes:
        """Generates a WAV file header for the given audio data and parameters."""
        parameters = self.parse_audio_mime_type(mime_type)
        bits_per_sample = parameters["bits_per_sample"]
        sample_rate = parameters["rate"]
        num_channels = 1
        data_size = len(audio_data)
        bytes_per_sample = bits_per_sample // 8
        block_align = num_channels * bytes_per_sample
        byte_rate = sample_rate * block_align
        chunk_size = 36 + data_size  # 36 bytes for header fields before data chunk size

        # http://soundfile.sapp.org/doc/WaveFormat/

        header = struct.pack(
            "<4sI4s4sIHHIIHH4sI",
            b"RIFF",          # ChunkID
            chunk_size,       # ChunkSize (total file size - 8 bytes)
            b"WAVE",          # Format
            b"fmt ",          # Subchunk1ID
            16,               # Subchunk1Size (16 for PCM)
            1,                # AudioFormat (1 for PCM)
            num_channels,     # NumChannels
            sample_rate,      # SampleRate
            byte_rate,        # ByteRate
            block_align,      # BlockAlign
            bits_per_sample,  # BitsPerSample
            b"data",          # Subchunk2ID
            data_size         # Subchunk2Size (size of audio data)
        )
        return header + audio_data

    @staticmethod
    def parse_audio_mime_type(mime_type: str) -> dict[str, int | None]:
        """Parses bits per sample and rate from an audio MIME type string.

        Assumes bits per sample is encoded like "L16" and rate as "rate=xxxxx".
        """
        bits_per_sample = 16
        rate = 24000

        # Extract rate from parameters
        parts = mime_type.split(";")
        for param in parts: # Skip the main type part
            param = param.strip()
            if param.lower().startswith("rate="):
                try:
                    rate_str = param.split("=", 1)[1]
                    rate = int(rate_str)
                except (ValueError, IndexError):
                    # Handle cases like "rate=" with no value or non-integer value
                    pass # Keep rate as default
            elif param.startswith("audio/L"):
                try:
                    bits_per_sample = int(param.split("L", 1)[1])
                except (ValueError, IndexError):
                    pass # Keep bits_per_sample as default if conversion fails

        return {"bits_per_sample": bits_per_sample, "rate": rate}


# if __name__ == "__main__":
#     import argparse
#     from dotenv import load_dotenv, dotenv_values

#     # load environment variables from .env file
#     load_dotenv()
#     env_vars = dotenv_values()  # Returns a dict of values from .env

#     parser = argparse.ArgumentParser(description="Generate TTS audio file from text input.")
#     parser.add_argument("--subject", type=str, required=True, help="Text to synthesize")
#     parser.add_argument("--user_id", type=str, required=True, help="User ID for file naming")
#     args = parser.parse_args()
    
#     # Read from loaded .env values first, fallback to os.environ if needed
#     api_key = env_vars.get("GEMINI_API_KEY")

#     generator = TTSGenerator(api_key=api_key)
#     out_path = generator.generate(subject=args.subject, user_id=args.user_id)
#     print(f"Generated: {out_path}")