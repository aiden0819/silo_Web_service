// src/pages/VideoCall/common/VideoSection.tsx
import RemoteVideoArea from "./RemoteVideoArea";
import { ReactNode } from "react";

interface VideoSectionProps {
  contact: {
    name: string;
    role: string;
  };
  characterView?: ReactNode;
}

export default function VideoSection({
  contact,
  characterView,
}: VideoSectionProps) {
  return (
    <div className="w-[400px] flex flex-col gap-4 p-4 bg-gray-50">
      {/* 상대방 비디오 */}
      <RemoteVideoArea contact={contact} />

      {/* 캐릭터/피드백 영역 */}
      {characterView}
    </div>
  );
}

