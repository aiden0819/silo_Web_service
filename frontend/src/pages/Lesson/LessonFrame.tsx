import { useState } from "react";
import { useNavigate } from "react-router-dom";
import QuestionTemplate from "./QuestionTemplate";

// 더미 데이터
const dummyLessons = [
  {
    id: 1,
    questionText: "그림을 보고 이름을 골라보세요.",
    contentType: "image" as const,
    contentData: "https://via.placeholder.com/400x400/ef4444/ffffff?text=Cup", // 실제로는 컵 이미지
    options: ["접시", "컵", "숟가락"],
    correctAnswer: "컵",
  },
  {
    id: 2,
    questionText: "문장의 빈칸을 알맞게 채워보세요.",
    contentType: "sentence" as const,
    contentData: "물고기가 ___ 에서 헤엄친다.",
    options: ["어항", "접시", "숟가락"],
    correctAnswer: "어항",
  },
];

export default function LessonFrame() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = dummyLessons.length;

  const currentLesson = dummyLessons[currentStep];

  const handleAnswerSelect = (answer: string) => {
    if (answer === currentLesson.correctAnswer) {
      alert("정답입니다! 🎉");
      handleNext();
    } else {
      alert("다시 한번 생각해보세요!");
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      alert("주어진 교안을 완료했습니다!");
      navigate("/home");
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progressPercentage = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="w-full min-h-screen flex flex-col bg-slate-50">
      {/* 헤더 영역 */}
      <header className="w-full p-2 bg-white border-b border-gray-200">
        <div className="flex justify-between items-center mb-4 w-full mx-auto">
          <button
            onClick={() => navigate("/home")}
            className="px-5 py-2.5 bg-transparent border border-gray-200 rounded-lg cursor-pointer text-[15px] font-semibold text-slate-500 transition-all duration-200 hover:bg-gray-50"
          >
            ← 나가기
          </button>
          <div className="flex items-center gap-3">
            <span className="text-base font-bold text-blue-600">
              {currentStep + 1} / {totalSteps}
            </span>
          </div>
        </div>
      </header>

      {/* 문제 템플릿 */}
      <main className="flex-1 py-8 px-5">
        <QuestionTemplate
          questionText={currentLesson.questionText}
          contentType={currentLesson.contentType}
          contentData={currentLesson.contentData}
          options={currentLesson.options}
          onAnswerSelect={handleAnswerSelect}
        />
      </main>

      {/* 하단 네비게이션 */}
      <footer className="w-full py-5 px-8 bg-white border-t border-gray-200 flex justify-center">
        <button
          onClick={handlePrevious}
          disabled={currentStep === 0}
          className={`px-8 py-3.5 text-base font-semibold border border-gray-200 rounded-lg cursor-pointer bg-white text-slate-500 transition-all duration-200 hover:bg-gray-50 ${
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
    </div>
  );
}
