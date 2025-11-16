// src/pages/VideoCall/GuardianCharacterView.tsx
// 보호자용 도구 뷰 - 그리기, 재생 컨트롤 등 도구 제공
import {
  Pen,
  Undo2,
  Trash2,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  HelpCircle,
  Maximize,
  X,
  PhoneOff,
} from "lucide-react";

export default function GuardianCharacterView() {
  return (
    <div className="flex-1 bg-white rounded-2xl flex flex-col p-6 border-2 border-gray-200">
      {/* 그리기 도구 */}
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

      {/* 재생 컨트롤 */}
      <div className="mb-6">
        <div className="grid grid-cols-4 gap-3">
          {/* 처음으로 */}
          <button className="flex flex-col items-center justify-center p-3 hover:bg-gray-100 rounded-lg transition">
            <ChevronsLeft className="w-10 h-10 text-black" />
          </button>

          {/* 이전 */}
          <button className="flex flex-col items-center justify-center p-3 hover:bg-gray-100 rounded-lg transition">
            <ChevronLeft className="w-10 h-10 text-black" />
          </button>

          {/* 다음 */}
          <button className="flex flex-col items-center justify-center p-3 hover:bg-gray-100 rounded-lg transition">
            <ChevronRight className="w-10 h-10 text-black" />
          </button>

          {/* 마지막으로 */}
          <button className="flex flex-col items-center justify-center p-3 hover:bg-gray-100 rounded-lg transition">
            <ChevronsRight className="w-10 h-10 text-black" />
          </button>
        </div>
      </div>

      {/* 기타 도구 */}
      <div className="space-y-3">
        {/* 레이아웃 변경 */}
        <button className="w-full flex items-center justify-between p-3 bg-white border-2 border-gray-200 hover:bg-gray-50 rounded-lg transition">
          <div className="flex items-center gap-2">
            <Maximize className="w-8 h-8 text-black" />
            <span className="font-medium">레이아웃 변경</span>
          </div>
        </button>

        {/* 화면 종료 후 화상 종료 */}
        <button className="w-full flex items-center justify-between p-3 bg-white border-2 border-gray-200 hover:bg-gray-50 rounded-lg transition">
          <div className="flex items-center gap-2">
            <X className="w-8 h-8 text-black" />
            <span className="font-medium">훈련 종료</span>
          </div>
        </button>
      </div>
    </div>
  );
}
