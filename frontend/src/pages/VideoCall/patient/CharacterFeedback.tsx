// src/pages/VideoCall/patient/CharacterFeedback.tsx
import idleGif from "../../../assets/gifs/idle.gif";

interface CharacterFeedbackProps {
  message?: string;
  characterImage?: string;
}

export default function CharacterFeedback({
  characterImage = idleGif,
}: CharacterFeedbackProps) {
  return (
    <div className="flex-1 bg-white rounded-2xl flex flex-col items-center justify-center p-6 border-2 border-gray-200">
      {/* 캐릭터 이미지 */}
      <img
        src={characterImage}
        alt="캐릭터"
        className="w-[160px] h-[160px] object-contain mb-4"
      />
    </div>
  );
}

