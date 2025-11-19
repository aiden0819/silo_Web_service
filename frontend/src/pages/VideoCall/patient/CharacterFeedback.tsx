// src/pages/VideoCall/patient/CharacterFeedback.tsx
import idleGif from "../../../assets/gifs/idle.gif";

interface CharacterFeedbackProps {
  message?: string;
  characterImage?: string;
  isOverlay?: boolean;
}

export default function CharacterFeedback({
  characterImage = idleGif,
  isOverlay = false,
}: CharacterFeedbackProps) {
  if (isOverlay) {
    // 오버레이 모드: 투명 배경에 캐릭터만 표시
    return (
      <div className="w-full h-full flex items-center justify-center">
        <img
          src={characterImage}
          alt="캐릭터"
          className="w-full h-full object-contain drop-shadow-lg"
        />
      </div>
    );
  }

  // 일반 모드: 배경과 함께 표시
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

