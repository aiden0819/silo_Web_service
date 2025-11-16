// src/pages/VideoCall/common/ControlBar.tsx
import dialIcon from "../../../assets/images/icons/dial.png";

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
  const iconClass = "w-6 h-6";

  return (
    <div className="bg-white border-t border-gray-200 px-6 py-4">
      <div className="flex items-center justify-center gap-4">
        {/* 마이크 */}
        <button
          onClick={onToggleMute}
          className={`${buttonClass} ${
            isMuted ? "bg-red-500 text-white" : "bg-gray-700 text-white"
          }`}
          aria-label={isMuted ? "마이크 켜기" : "마이크 끄기"}
        >
          <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
            {isMuted ? (
              <path
                fillRule="evenodd"
                d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z"
                clipRule="evenodd"
              />
            ) : (
              <path
                fillRule="evenodd"
                d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z"
                clipRule="evenodd"
              />
            )}
          </svg>
        </button>

        {/* 카메라 */}
        <button
          onClick={onToggleVideo}
          className={`${buttonClass} ${
            isVideoOff ? "bg-red-500 text-white" : "bg-gray-700 text-white"
          }`}
          aria-label={isVideoOff ? "카메라 켜기" : "카메라 끄기"}
        >
          <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
            {isVideoOff ? (
              <path d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A2 2 0 0017 14V6a2 2 0 00-2.828-1.828l-1.473-1.473A1 1 0 0011.414 2H3.707zM13.5 5.172l3.5 3.5v2.656l-3.5-3.5V5.172zM2 6a2 2 0 012-2h1.586l6.414 6.414V14a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
            ) : (
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
            )}
          </svg>
        </button>

        {/* 채팅 */}
        <button
          className={`${buttonClass} bg-gray-700 text-white`}
          aria-label="채팅"
        >
          <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {/* 손들기 */}
        <button
          className={`${buttonClass} bg-gray-700 text-white`}
          aria-label="손들기"
        >
          <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 6a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1zM7 8a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm-3 2a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zm-1 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" />
          </svg>
        </button>

        {/* 화면 공유 */}
        <button
          className={`${buttonClass} bg-gray-700 text-white`}
          aria-label="화면 공유"
        >
          <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 4a1 1 0 011-1h14a1 1 0 011 1v10a1 1 0 01-1 1H3a1 1 0 01-1-1V4zm2 1v8h12V5H4z" />
            <path d="M8 10a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
          </svg>
        </button>

        {/* 더보기 */}
        <button
          className={`${buttonClass} bg-gray-700 text-white`}
          aria-label="더보기"
        >
          <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>

        {/* 구분선 */}
        <div className="w-px h-10 bg-gray-300 mx-2" />

        {/* 전화 끊기 */}
        <button
          onClick={onEndCall}
          className={`${buttonClass} w-24 bg-red-500 text-white hover:bg-red-600`}
          aria-label="통화 종료"
        >
          <img src={dialIcon} alt="통화 종료" className="w-10" />
        </button>
      </div>
    </div>
  );
}

