// src/pages/VideoCall/guardian/GuardianCharacterView.tsx
// 보호자용 도구 뷰 - 그리기, 재생 컨트롤 등 도구 제공
import DrawingTools from "./DrawingTools";
import LessonControls from "./LessonControls";
import OtherTools from "./OtherTools";

interface GuardianCharacterViewProps {
  selectedColor: string;
  onColorChange: (color: string) => void;
  onUndo: () => void;
  onClear: () => void;
}

export default function GuardianCharacterView({
  selectedColor,
  onColorChange,
  onUndo,
  onClear,
}: GuardianCharacterViewProps) {
  return (
    <div className="flex-1 bg-white rounded-2xl flex flex-col p-4 border-2 border-gray-200">
      {/* 그리기 도구 */}
      <DrawingTools
        selectedColor={selectedColor}
        onColorChange={onColorChange}
        onUndo={onUndo}
        onClear={onClear}
      />

      {/* 교안 컨트롤 */}
      <LessonControls />

      {/* 기타 도구 */}
      <OtherTools />
    </div>
  );
}

