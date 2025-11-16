// src/pages/VideoCall/guardian/DrawingTools.tsx
// 그리기 도구 컴포넌트
import { Pen, Undo2, Trash2 } from "lucide-react";

export default function DrawingTools() {
  return (
    <div className="mb-6">
      <div className="grid grid-cols-5 gap-3">
        {/* 검은 펜 */}
        <button className="flex flex-col items-center justify-center p-3 hover:bg-gray-100 rounded-lg transition">
          <Pen className="w-8 h-8 text-black" />
        </button>

        {/* 빨간 펜 */}
        <button className="flex flex-col items-center justify-center p-3 hover:bg-gray-100 rounded-lg transition">
          <Pen className="w-8 h-8 text-red-500" />
        </button>

        {/* 파란 펜 */}
        <button className="flex flex-col items-center justify-center p-3 hover:bg-gray-100 rounded-lg transition">
          <Pen className="w-8 h-8 text-blue-500" />
        </button>

        {/* 되돌리기 */}
        <button className="flex flex-col items-center justify-center p-3 hover:bg-gray-100 rounded-lg transition">
          <Undo2 className="w-8 h-8 text-black" />
        </button>

        {/* 삭제 */}
        <button className="flex flex-col items-center justify-center p-3 hover:bg-gray-100 rounded-lg transition">
          <Trash2 className="w-8 h-8 text-black" />
        </button>
      </div>
    </div>
  );
}

