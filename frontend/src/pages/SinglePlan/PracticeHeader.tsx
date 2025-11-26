// 상단 헤더바 컴포넌트
import type { FC } from "react";

interface PracticeHeaderProps {
  title: string;
  currentIndex: number;
  totalSteps: number;
  onBack: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const PracticeHeader: FC<PracticeHeaderProps> = ({
  title,
  currentIndex,
  totalSteps,
  onBack,
  onPrev,
  onNext,
}) => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-900 font-bold text-lg"
        >
          ← 돌아가기
        </button>
        <div className="h-6 w-px bg-gray-300" />
        <div className="font-bold text-gray-900">
          혼자 훈련하기 - {title}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-500">
          {currentIndex + 1} / {totalSteps}
        </div>
        <button
          onClick={onPrev}
          className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 font-bold"
        >
          이전
        </button>
        <button
          onClick={onNext}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-bold"
        >
          {currentIndex + 1 === totalSteps ? "완료" : "다음"}
        </button>
      </div>
    </div>
  );
};

export default PracticeHeader;


