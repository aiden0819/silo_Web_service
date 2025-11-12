import { MainButton, SecondaryButton } from "../../components/Buttons";

interface LessonFooterProps {
  currentStep: number;
  totalSteps: number;
  progressPercentage: number;
  onPrevious: () => void;
  onNext: () => void;
}

export default function LessonFooter({
  currentStep,
  totalSteps,
  progressPercentage,
  onPrevious,
  onNext,
}: LessonFooterProps) {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <footer className="w-full flex flex-col gap-5">
      {/* 네비게이션 버튼 */}
      <div className="flex justify-end w-full gap-4 px-5">
        <SecondaryButton onClick={onPrevious} disabled={isFirstStep}>
          ← 이전
        </SecondaryButton>

        <MainButton onClick={onNext}>
          {isLastStep ? "완료" : "다음 →"}
        </MainButton>
      </div>
      {/* 진행률 바 */}
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-linear-to-r from-[#FF9500] to-[#e76b3f] rounded-full transition-[width] duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </footer>
  );
}
