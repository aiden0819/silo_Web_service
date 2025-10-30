import os
import mimetypes
from pathlib import Path

# Google Generative AI Python SDK v2 (gemini)
# Requires: pip install google-genai
from google import genai
from google.genai import types


def _ensure_output_dir(word: str) -> Path:
    base_path = Path(__file__).parent.parent
    sounds_dir = base_path / "data" / "sounds" / "단어_sound" / "ex"
    sounds_dir.mkdir(parents=True, exist_ok=True)
    # sanitize filename minimally
    safe_name = word.strip().replace("/", "-")
    return sounds_dir / safe_name


def _save_binary_file(path_without_ext: Path, mime_type: str, data: bytes) -> Path:
    extension = mimetypes.guess_extension(mime_type) or ".wav"
    out_path = path_without_ext.with_suffix(extension)
    with open(out_path, "wb") as f:
        f.write(data)
    return out_path


def generate(word: str) -> Path:
    """Synchronous wrapper for Gemini TTS generation for a single word.

    Returns the saved file path.
    """
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY environment variable is not set")

    client = genai.Client(api_key=api_key)

    model = "gemini-2.5-pro-preview-tts"
    contents = [
        types.Content(
            role="user",
            parts=[types.Part.from_text(text=word)],
        )
    ]
    config = types.GenerateContentConfig(
        temperature=1,
        response_modalities=["audio"],
        speech_config=types.SpeechConfig(
            voice_config=types.VoiceConfig(
                prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name="Despina")
            )
        ),
    )

    save_base = _ensure_output_dir(word)
    saved_path: Path | None = None

    for chunk in client.models.generate_content_stream(
        model=model, contents=contents, config=config
    ):
        if (
            not getattr(chunk, "candidates", None)
            or chunk.candidates[0].content is None
            or chunk.candidates[0].content.parts is None
        ):
            continue
        part = chunk.candidates[0].content.parts[0]
        if getattr(part, "inline_data", None) and getattr(part.inline_data, "data", None):
            inline = part.inline_data
            data_buffer = inline.data
            mime_type = inline.mime_type or "audio/wav"
            saved_path = _save_binary_file(save_base, mime_type, data_buffer)
        else:
            # Non-audio text output
            if getattr(chunk, "text", None):
                print(chunk.text)

    if saved_path is None:
        raise RuntimeError(f"No audio data produced for word: {word}")
    return saved_path



