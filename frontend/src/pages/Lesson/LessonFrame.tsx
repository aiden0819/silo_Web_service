import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LessonHeader from "./LessonHeader";
import LessonContent from "./LessonContent";
import LessonFooter from "./LessonFooter";
import coffeeImage from "../../assets/lecture/그림보고이름/커피.png";

// 더미 데이터
const dummyLessons = [
  {
    id: 1,
    questionText: "그림을 보고 이름을 골라보세요.",
    contentType: "image" as const,
    contentData: coffeeImage,
    options: ["접시", "커피", "숟가락"],
    correctAnswer: "커피",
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
    <div className="w-full min-h-screen flex flex-col bg-slate-50 gap-3">
      <LessonHeader currentStep={currentStep} totalSteps={totalSteps} />

      <div className="flex-1">
        <LessonContent
          questionText={currentLesson.questionText}
          contentType={currentLesson.contentType}
          contentData={currentLesson.contentData}
          options={currentLesson.options}
          onAnswerSelect={handleAnswerSelect}
        />
      </div>

      <LessonFooter
        currentStep={currentStep}
        totalSteps={totalSteps}
        progressPercentage={progressPercentage}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </div>
  );
}
