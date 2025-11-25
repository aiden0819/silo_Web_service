// src/pages/VideoCall/common/LessonSection.tsx
import QuestionTemplate from "../../Lesson/QuestionTemplate";

interface LessonSectionProps {
  lessonData: {
    title: string;
    image: string;
    options: string[];
    correctAnswer: string;
  };
  /**
   * 선택지 클릭 시 상위 컴포넌트에서 정답 체크 등을 할 수 있도록 하는 콜백.
   * 제공되지 않으면 기본으로 콘솔에만 출력합니다.
   */
  onAnswerSelect?: (answer: string) => void;
}

export default function LessonSection({
  lessonData,
  onAnswerSelect,
}: LessonSectionProps) {
  const handleAnswerSelect = (answer: string) => {
    if (onAnswerSelect) {
      onAnswerSelect(answer);
      return;
    }

    // 기본 동작: 콘솔 로그
    console.log("선택한 답:", answer);
  };

  return (
    <div className="flex-1 p-8 flex flex-col items-center justify-center bg-white border-r border-gray-200">
      <QuestionTemplate
        questionText={lessonData.title}
        contentType="image"
        contentData={lessonData.image}
        options={lessonData.options}
        onAnswerSelect={handleAnswerSelect}
      />
    </div>
  );
}

