// src/pages/VideoCall/guardian/OtherTools.tsx
// 기타 도구 컴포넌트
import { Maximize, X } from "lucide-react";

export default function OtherTools() {
  return (
    <div className="space-y-2">
      {/* 레이아웃 변경 */}
      <button className="w-full flex items-center justify-between p-2 bg-white border-2 border-gray-200 hover:bg-gray-50 rounded-lg transition">
        <div className="flex items-center gap-2">
          <Maximize className="w-6 h-6 text-black" />
          <span className="text-sm font-medium">레이아웃 변경</span>
        </div>
      </button>

      {/* 훈련 종료 */}
      <button className="w-full flex items-center justify-between p-2 bg-white border-2 border-gray-200 hover:bg-gray-50 rounded-lg transition">
        <div className="flex items-center gap-2">
          <X className="w-6 h-6 text-black" />
          <span className="text-sm font-medium">훈련 종료</span>
        </div>
      </button>
    </div>
  );
}

