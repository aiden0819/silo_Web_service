// src/pages/VideoCall/guardian/OtherTools.tsx
// 기타 도구 컴포넌트
import { Maximize, X } from "lucide-react";

export default function OtherTools() {
  return (
    <div className="grid grid-cols-2 gap-2">
      {/* 레이아웃 변경 */}
      <button className="flex flex-col items-center justify-center p-2 bg-white border-2 border-gray-200 hover:bg-gray-50 rounded-lg transition">
        <Maximize className="w-6 h-6 text-black mb-1" />
        <span className="text-xs font-medium">레이아웃</span>
      </button>

      {/* 훈련 종료 */}
      <button className="flex flex-col items-center justify-center p-2 bg-white border-2 border-gray-200 hover:bg-gray-50 rounded-lg transition">
        <X className="w-6 h-6 text-black mb-1" />
        <span className="text-xs font-medium">훈련 종료</span>
      </button>
    </div>
  );
}

