// src/pages/VideoCall/common/LessonSection.tsx
import QuestionTemplate from "../../Lesson/QuestionTemplate";

interface LessonSectionProps {
  lessonData: {
    title: string;
    image: string;
    options: string[];
    correctAnswer: string;
  };
}

export default function LessonSection({ lessonData }: LessonSectionProps) {
  const handleAnswerSelect = (answer: string) => {
    // TODO: 정답 체크 로직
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

