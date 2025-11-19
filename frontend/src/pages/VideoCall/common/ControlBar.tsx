// src/pages/VideoCall/common/ControlBar.tsx
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Hand,
  MoreVertical,
  PhoneOff,
} from "lucide-react";

interface ControlBarProps {
  isMuted: boolean;
  isVideoOff: boolean;
  onToggleMute: () => void;
  onToggleVideo: () => void;
  onEndCall: () => void;
}

export default function ControlBar({
  isMuted,
  isVideoOff,
  onToggleMute,
  onToggleVideo,
  onEndCall,
}: ControlBarProps) {
  const buttonClass =
    "w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-110";
  const iconSize = 24;

  return (
    <div className="bg-white border-t border-gray-200 px-6 py-4">
      <div className="flex items-center justify-center gap-4">
        {/* 마이크 */}
        <button
          onClick={onToggleMute}
          className={`${buttonClass} ${
            isMuted
              ? "bg-red-500 hover:bg-red-600 text-white"
              : "bg-green-500 hover:bg-green-600 text-white"
          }`}
          aria-label={isMuted ? "마이크 켜기" : "마이크 끄기"}
        >
          {isMuted ? <MicOff size={iconSize} /> : <Mic size={iconSize} />}
        </button>

        {/* 카메라 */}
        <button
          onClick={onToggleVideo}
          className={`${buttonClass} ${
            isVideoOff
              ? "bg-red-500 hover:bg-red-600 text-white"
              : "bg-green-500 hover:bg-green-600 text-white"
          }`}
          aria-label={isVideoOff ? "카메라 켜기" : "카메라 끄기"}
        >
          {isVideoOff ? (
            <VideoOff size={iconSize} />
          ) : (
            <Video size={iconSize} />
          )}
        </button>

        {/* 손들기 */}
        <button
          className={`${buttonClass} bg-gray-700 hover:bg-gray-800 text-white`}
          aria-label="손들기"
        >
          <Hand size={iconSize} />
        </button>

        {/* 더보기 */}
        <button
          className={`${buttonClass} bg-gray-700 hover:bg-gray-800 text-white`}
          aria-label="더보기"
        >
          <MoreVertical size={iconSize} />
        </button>

        {/* 구분선 */}
        <div className="w-px h-10 bg-gray-300 mx-2" />

        {/* 전화 끊기 */}
        <button
          onClick={onEndCall}
          className={`${buttonClass} w-24 bg-red-500 text-white hover:bg-red-600`}
          aria-label="통화 종료"
        >
          <PhoneOff size={28} />
        </button>
      </div>
    </div>
  );
}
