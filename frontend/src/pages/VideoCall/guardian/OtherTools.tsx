// src/pages/VideoCall/guardian/OtherTools.tsx
// 기타 도구 컴포넌트
import { Maximize, X } from "lucide-react";

export default function OtherTools() {
  return (
    <div className="space-y-3">
      {/* 레이아웃 변경 */}
      <button className="w-full flex items-center justify-between p-3 bg-white border-2 border-gray-200 hover:bg-gray-50 rounded-lg transition">
        <div className="flex items-center gap-2">
          <Maximize className="w-8 h-8 text-black" />
          <span className="font-medium">레이아웃 변경</span>
        </div>
      </button>

      {/* 훈련 종료 */}
      <button className="w-full flex items-center justify-between p-3 bg-white border-2 border-gray-200 hover:bg-gray-50 rounded-lg transition">
        <div className="flex items-center gap-2">
          <X className="w-8 h-8 text-black" />
          <span className="font-medium">훈련 종료</span>
        </div>
      </button>
    </div>
  );
}

