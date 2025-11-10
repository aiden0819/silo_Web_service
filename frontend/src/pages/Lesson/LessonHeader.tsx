import { useNavigate } from "react-router-dom";

interface LessonHeaderProps {
  currentStep: number;
  totalSteps: number;
}

export default function LessonHeader({
  currentStep,
  totalSteps,
}: LessonHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="w-full p-6 bg-white border-b border-gray-200">
      <div className="flex justify-between items-center w-full mx-auto gap-5">
        <button
          onClick={() => navigate("/home")}
          className="w-30 px-5 py-2.5 bg-transparent border border-gray-200 rounded-lg cursor-pointer text-[15px] font-semibold text-slate-500 transition-all duration-200 hover:bg-gray-50"
        >
          ← 나가기
        </button>
        <div className="w-full bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
          <p className="text-sm text-slate-700">
            <span className="font-bold text-blue-700">김환자</span> 님과 원격
            언어치료를 진행하고 있습니다.
          </p>
        </div>
        <div className="w-30 flex items-left">
          <span className="text-base font-bold text-blue-600">
            {currentStep + 1} / {totalSteps}
          </span>
        </div>
      </div>
    </header>
  );
}
