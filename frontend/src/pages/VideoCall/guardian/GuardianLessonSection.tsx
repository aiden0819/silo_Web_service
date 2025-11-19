// src/pages/VideoCall/guardian/GuardianLessonSection.tsx
// 보호자용 학습 섹션 (그리기 캔버스 포함)
import { useRef, useEffect, useState } from "react";
import QuestionTemplate from "../../Lesson/QuestionTemplate";
import DrawingCanvas from "./DrawingCanvas";

interface GuardianLessonSectionProps {
  lessonData: {
    title: string;
    image: string;
    options: string[];
    correctAnswer: string;
  };
  penColor: string;
  onClear: () => void;
  onUndo: () => void;
  clearTrigger: number;
  undoTrigger: number;
}

export default function GuardianLessonSection({
  lessonData,
  penColor,
  onClear,
  onUndo,
  clearTrigger,
  undoTrigger,
}: GuardianLessonSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canvasPosition, setCanvasPosition] = useState({ x: 0, y: 0, width: 0, height: 0 });

  const handleAnswerSelect = (answer: string) => {
    // TODO: 정답 체크 로직
    console.log("선택한 답:", answer);
  };

  useEffect(() => {
    const updateCanvasPosition = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setCanvasPosition({
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
        });
      }
    };

    // 초기 위치 설정
    setTimeout(updateCanvasPosition, 100);

    // 윈도우 리사이즈 시 업데이트
    window.addEventListener("resize", updateCanvasPosition);
    return () => window.removeEventListener("resize", updateCanvasPosition);
  }, []);

  return (
    <div className="flex-1 p-8 flex flex-col items-center justify-center bg-white border-r border-gray-200">
      <div ref={containerRef} className="relative w-full h-full flex items-center justify-center">
        <QuestionTemplate
          questionText={lessonData.title}
          contentType="image"
          contentData={lessonData.image}
          options={lessonData.options}
          onAnswerSelect={handleAnswerSelect}
        />
        {/* QuestionTemplate 위에 그리기 캔버스 오버레이 */}
        {canvasPosition.width > 0 && (
          <div className="absolute inset-0 pointer-events-auto">
            <DrawingCanvas
              penColor={penColor}
              onClear={onClear}
              onUndo={onUndo}
              clearTrigger={clearTrigger}
              undoTrigger={undoTrigger}
            />
          </div>
        )}
      </div>
    </div>
  );
}

