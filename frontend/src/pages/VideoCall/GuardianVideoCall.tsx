// src/pages/VideoCall/GuardianVideoCall.tsx
// 보호자용 비디오 콜 페이지
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import VideoSection from "./common/VideoSection";
import ControlBar from "./common/ControlBar";
import GuardianCharacterView from "./guardian/GuardianCharacterView";
import GuardianLessonSection from "./guardian/GuardianLessonSection";
import LocalCameraArea from "./common/LocalCameraArea";

interface LocationState {
  contact: {
    id: string;
    name: string;
    role: "보호자" | "재활사";
  };
}

export default function GuardianVideoCall() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  // 그리기 상태 관리
  const [penColor, setPenColor] = useState("#000000");
  const [clearTrigger, setClearTrigger] = useState(0);
  const [undoTrigger, setUndoTrigger] = useState(0);

  const handleClear = () => {
    setClearTrigger((prev) => prev + 1);
  };

  const handleUndo = () => {
    setUndoTrigger((prev) => prev + 1);
  };

  const handleEndCall = () => {
    navigate("/meeting");
  };

  // 임시 학습 데이터
  const lessonData = {
    title: "그림을 보고 이름을 골라보세요.",
    image: "../../assets/lecture/그림보고이름/라면.png", // 실제로는 이미지 URL
    options: ["접시", "컵", "손가락"],
    correctAnswer: "컵",
  };

  // 테스트용 기본 contact 정보 (실제로는 state에서 받아옴)
  const contact = state?.contact || {
    id: "test-1",
    name: "테스트 환자",
    role: "재활사" as const,
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 상단 헤더 */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            {contact.name[0]}
          </div>
          <div>
            <div className="font-bold text-gray-900">
              {contact.name}님과 원격 언어치료를 진행하고 있습니다.
            </div>
            <div className="text-sm text-gray-500">{contact.role}</div>
          </div>
        </div>
        <div className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
          보호자 모드
        </div>
      </div>

      {/* 메인 컨텐츠 영역 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 왼쪽: 학습 영역 with 그리기 캔버스 */}
        <GuardianLessonSection
          lessonData={lessonData}
          penColor={penColor}
          onClear={handleClear}
          onUndo={handleUndo}
          clearTrigger={clearTrigger}
          undoTrigger={undoTrigger}
        />

        {/* 오른쪽: 비디오 영역 */}
        <VideoSection
          contact={contact}
          characterView={
            <GuardianCharacterView
              selectedColor={penColor}
              onColorChange={setPenColor}
              onUndo={handleUndo}
              onClear={handleClear}
            />
          }
          localCamera={<LocalCameraArea isVideoOff={isVideoOff} />}
        />
      </div>

      {/* 하단: 컨트롤 바 */}
      <ControlBar
        isMuted={isMuted}
        isVideoOff={isVideoOff}
        onToggleMute={() => setIsMuted(!isMuted)}
        onToggleVideo={() => setIsVideoOff(!isVideoOff)}
        onEndCall={handleEndCall}
      />
    </div>
  );
}
