// src/pages/VideoCall/common/VideoSection.tsx
import RemoteVideoArea from "./RemoteVideoArea";
import { ReactNode } from "react";

interface VideoSectionProps {
  contact: {
    name: string;
    role: string;
  };
  characterView?: ReactNode;
  localCamera?: ReactNode;
  overlayCharacter?: boolean; // 캐릭터를 카메라 위에 오버레이할지 여부
}

export default function VideoSection({
  contact,
  characterView,
  localCamera,
  overlayCharacter = false,
}: VideoSectionProps) {
  return (
    <div className="w-[400px] flex flex-col gap-4 p-4 bg-gray-50">
      {/* 상대방 비디오 */}
      <RemoteVideoArea contact={contact} />

      {/* 자신의 카메라 + 캐릭터 영역 */}
      {localCamera && (
        <div className="flex-1 relative">
          {/* 자신의 카메라 */}
          {localCamera}
          
          {/* 캐릭터 오버레이 (환자 모드) */}
          {overlayCharacter && characterView && (
            <div className="absolute bottom-6 right-6 w-40 h-40 z-30">
              {characterView}
            </div>
          )}
        </div>
      )}

      {/* 캐릭터/피드백 영역 (보호자 모드 - 별도 표시) */}
      {!overlayCharacter && characterView}
    </div>
  );
}

