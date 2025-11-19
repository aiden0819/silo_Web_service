// src/pages/VideoCall/common/LocalCameraArea.tsx
import personIcon from "../../../assets/images/icons/person.svg";
import { useWebcam } from "./useWebcam";

interface LocalCameraAreaProps {
  isVideoOff?: boolean;
  label?: string;
}

export default function LocalCameraArea({
  isVideoOff = false,
  label = "나",
}: LocalCameraAreaProps) {
  const { videoRef, hasError, isLoading, cameraActive, errorMessage } =
    useWebcam({ isVideoOff });

  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden relative w-full h-full">
      {/* 비디오 스트림 */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`w-full h-full object-cover ${
          isVideoOff || hasError ? "hidden" : ""
        }`}
      />

      {/* 로딩 오버레이 */}
      {isLoading && !isVideoOff && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800 z-10">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <div className="text-white text-sm">카메라 로딩 중...</div>
            <div className="text-gray-400 text-xs mt-2">
              권한 요청 대화상자가 나타나면 '허용'을 클릭하세요
            </div>
          </div>
        </div>
      )}

      {/* 비디오 꺼짐 또는 오류 상태 */}
      {(isVideoOff || hasError) && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
          <div className="text-center px-4">
            <div className="w-20 h-20 mx-auto mb-3 bg-gray-700 rounded-full overflow-hidden flex items-center justify-center">
              <img
                src={personIcon}
                alt="프로필"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-white text-sm mb-2">
              {hasError
                ? "카메라를 사용할 수 없습니다"
                : "카메라가 꺼져있습니다"}
            </div>
            {hasError && errorMessage && (
              <div className="text-yellow-400 text-xs mt-2 max-w-xs">
                {errorMessage}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 이름 태그 */}
      <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-lg z-20">
        <div className="text-white text-xs font-semibold">
          {label} {cameraActive && "🟢"}
        </div>
      </div>
    </div>
  );
}

