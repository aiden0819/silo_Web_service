// src/pages/SinglePlan/PracticeSession.tsx
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import LessonSection from "../../pages/VideoCall/common/LessonSection";
import CharacterFeedback from "../../pages/VideoCall/patient/CharacterFeedback";

export default function PracticeSession() {
  const navigate = useNavigate();
  const { gyoanType } = useParams<{ gyoanType: string }>();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 8;

  // 임시 학습 데이터 (나중에 실제 교안 데이터로 교체)
  const lessonData = {
    title: "그림을 보고 이름을 골라보세요.",
    image: "../../assets/lecture/그림보고이름/라면.png",
    options: ["접시", "컵", "손가락"],
    correctAnswer: "컵",
  };

  const handleBack = () => {
    navigate("/single_plan");
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // 완료 시 목록으로 돌아가기
      navigate("/single_plan");
    }
  };

  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 상단 헤더 */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="text-gray-600 hover:text-gray-900 font-bold text-lg"
          >
            ← 돌아가기
          </button>
          <div className="h-6 w-px bg-gray-300" />
          <div className="font-bold text-gray-900">
            혼자 훈련하기 - {gyoanType || "이미지 보고 이름 말하기"}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-500">
            {currentStep} / {totalSteps}
          </div>
          <button
            onClick={handleNext}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-bold"
          >
            {currentStep === totalSteps ? "완료" : "다음"}
          </button>
        </div>
      </div>

      {/* 메인 컨텐츠 영역 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 왼쪽: 학습 영역 */}
        <LessonSection lessonData={lessonData} />

        {/* 오른쪽: 캐릭터 피드백 영역 */}
        <div className="w-[400px] flex flex-col gap-4 p-4 bg-gray-50">
          <CharacterFeedback />
        </div>
      </div>

      {/* 하단: 프로그레스 바 */}
      <div className="w-full h-2 bg-gray-200">
        <div
          className="h-full bg-[#FF9500] transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </div>
  );
}
