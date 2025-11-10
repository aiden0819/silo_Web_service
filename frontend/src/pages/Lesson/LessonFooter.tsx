interface LessonFooterProps {
  currentStep: number;
  totalSteps: number;
  progressPercentage: number;
  onPrevious: () => void;
}

export default function LessonFooter({
  currentStep,
  totalSteps,
  progressPercentage,
  onPrevious,
}: LessonFooterProps) {
  return (
    <footer className="w-full py-5 px-8 bg-white border-t border-gray-200 flex flex-col items-center justify-center gap-5">
      <button
        onClick={onPrevious}
        disabled={currentStep === 0}
        className={`w-30 px-8 py-3.5 text-base font-semibold border border-gray-200 rounded-lg cursor-pointer bg-white text-slate-500 transition-all duration-200 hover:bg-gray-50 ${
          currentStep === 0 ? "opacity-40 cursor-not-allowed" : ""
        }`}
      >
        ← 이전
      </button>

      {/* 진행률 바 */}
      <div className="w-full max-w-[1200px] h-2 bg-gray-200 rounded-full overflow-hidden mx-auto">
        <div
          className="h-full bg-gradient-to-r from-blue-600 to-blue-500 rounded-full transition-[width] duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </footer>
  );
}

