// src/pages/VideoCall/common/VideoSection.tsx
import RemoteVideoArea from "./RemoteVideoArea";
import type { ReactNode } from "react";

interface VideoSectionProps {
  contact: {
    name: string;
    role: string;
  };
  characterView?: ReactNode;
  localCamera?: ReactNode;
}

export default function VideoSection({
  contact,
  characterView,
  localCamera,
}: VideoSectionProps) {
  return (
    <div className="w-[320px] flex flex-col gap-3 p-3 bg-gray-50">
      {/* 상대방 비디오 */}
      <div className="w-full aspect-video shrink-0">
        <RemoteVideoArea contact={contact} />
      </div>

      {/* 자신의 카메라 */}
      {localCamera && (
        <div className="w-full aspect-video shrink-0">{localCamera}</div>
      )}

      {/* 캐릭터/피드백 영역 */}
      {characterView && <div className="flex-1 min-h-0">{characterView}</div>}
    </div>
  );
}
