// src/pages/VideoCall/guardian/LessonControls.tsx
// 교안 컨트롤 컴포넌트 (재생 컨트롤)
import {
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from "lucide-react";

export default function LessonControls() {
  return (
    <div className="mb-3">
      <div className="grid grid-cols-4 gap-2">
        {/* 처음으로 */}
        <button className="flex flex-col items-center justify-center p-2 hover:bg-gray-100 rounded-lg transition">
          <ChevronsLeft className="w-7 h-7 text-black" />
        </button>

        {/* 이전 */}
        <button className="flex flex-col items-center justify-center p-2 hover:bg-gray-100 rounded-lg transition">
          <ChevronLeft className="w-7 h-7 text-black" />
        </button>

        {/* 다음 */}
        <button className="flex flex-col items-center justify-center p-2 hover:bg-gray-100 rounded-lg transition">
          <ChevronRight className="w-7 h-7 text-black" />
        </button>

        {/* 마지막으로 */}
        <button className="flex flex-col items-center justify-center p-2 hover:bg-gray-100 rounded-lg transition">
          <ChevronsRight className="w-7 h-7 text-black" />
        </button>
      </div>
    </div>
  );
}

