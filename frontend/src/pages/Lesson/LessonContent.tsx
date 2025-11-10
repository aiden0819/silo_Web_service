import QuestionTemplate from "./QuestionTemplate";

interface LessonContentProps {
  questionText: string;
  contentType: "image" | "sentence";
  contentData: string;
  options: string[];
  onAnswerSelect: (answer: string) => void;
}

export default function LessonContent({
  questionText,
  contentType,
  contentData,
  options,
  onAnswerSelect,
}: LessonContentProps) {
  return (
    <main className="">
      <QuestionTemplate
        questionText={questionText}
        contentType={contentType}
        contentData={contentData}
        options={options}
        onAnswerSelect={onAnswerSelect}
      />
    </main>
  );
}

