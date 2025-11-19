// src/pages/VideoCall/guardian/DrawingTools.tsx
// 그리기 도구 컴포넌트
import { Pen, Undo2, Trash2 } from "lucide-react";

interface DrawingToolsProps {
  selectedColor: string;
  onColorChange: (color: string) => void;
  onUndo: () => void;
  onClear: () => void;
}

export default function DrawingTools({
  selectedColor,
  onColorChange,
  onUndo,
  onClear,
}: DrawingToolsProps) {
  const colors = [
    { name: "black", value: "#000000" },
    { name: "red", value: "#ef4444" },
    { name: "blue", value: "#3b82f6" },
  ];

  return (
    <div className="mb-3">
      <div className="grid grid-cols-5 gap-2">
        {/* 펜 색상들 */}
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => onColorChange(color.value)}
            className={`flex flex-col items-center justify-center p-2 rounded-lg transition ${
              selectedColor === color.value
                ? "bg-blue-100 border-2 border-blue-500"
                : "hover:bg-gray-100"
            }`}
          >
            <Pen className="w-6 h-6" style={{ color: color.value }} />
          </button>
        ))}

        {/* 되돌리기 */}
        <button
          onClick={onUndo}
          className="flex flex-col items-center justify-center p-2 hover:bg-gray-100 rounded-lg transition"
        >
          <Undo2 className="w-6 h-6 text-black" />
        </button>

        {/* 삭제 */}
        <button
          onClick={onClear}
          className="flex flex-col items-center justify-center p-2 hover:bg-gray-100 rounded-lg transition"
        >
          <Trash2 className="w-6 h-6 text-black" />
        </button>
      </div>
    </div>
  );
}

