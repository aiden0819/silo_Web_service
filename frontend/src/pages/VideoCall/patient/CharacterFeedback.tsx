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
    <div className="w-full h-full bg-white rounded-2xl flex flex-col items-center justify-center p-4 border-2 border-gray-200">
      {/* 캐릭터 이미지 */}
      <img
        src={characterImage}
        alt="캐릭터"
        className="w-full h-full object-contain"
      />
    </div>
  );
}

