// src/pages/Meeting/CallingScreen.tsx
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import dialIcon from "../../assets/images/icons/dial.png";

interface LocationState {
  contact: {
    id: string;
    name: string;
    role: "보호자" | "재활사";
  };
}

export default function CallingScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;
  const [dots, setDots] = useState("");

  // 점 애니메이션
  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);

    return () => clearInterval(interval);
  }, []);

  // 3초 후 자동으로 화상통화 화면으로 이동
  useEffect(() => {
    if (state?.contact) {
      const timer = setTimeout(() => {
        navigate("/video-call", { state });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [state, navigate]);

  // 연락처 정보가 없으면 Meeting 페이지로 리다이렉트
  useEffect(() => {
    if (!state?.contact) {
      navigate("/meeting");
    }
  }, [state, navigate]);

  const handleEndCall = () => {
    navigate("/meeting");
  };

  if (!state?.contact) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-400 to-green-300">
      <div className="bg-white rounded-3xl shadow-2xl p-12 w-full max-w-md">
        {/* 제목 */}
        <h1 className="text-xl font-bold text-center mb-8 text-gray-800">
          통화 연결 중{dots}
        </h1>

        {/* 프로필 영역 */}
        <div className="flex flex-col items-center gap-6 mb-8">
          {/* 프로필 이미지 */}
          <div className="relative w-44 h-44">
            <div className="w-full h-full rounded-full overflow-hidden bg-gray-100 shadow-lg">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="50" r="50" fill="#d1d5db" />
                <circle cx="50" cy="40" r="18" fill="#000" />
                <ellipse cx="50" cy="85" rx="35" ry="30" fill="#000" />
              </svg>
            </div>
            {/* 온라인 상태 표시 */}
            <div className="absolute bottom-3 right-3 w-7 h-7 rounded-full bg-green-500 border-4 border-white" />
          </div>

          {/* 이름 */}
          <div className="text-3xl font-bold text-gray-900">
            {state.contact.name}
          </div>

          {/* 역할 배지 */}
          <div className="px-6 py-2 bg-amber-100 text-amber-900 rounded-full text-base font-semibold">
            {state.contact.role}
          </div>
        </div>

        {/* 전화 끊기 버튼 */}
        <div className="flex justify-center">
          <button
            onClick={handleEndCall}
            className="w-24 h-16 rounded-full bg-red-500 hover:bg-red-600 active:bg-red-700 shadow-lg hover:shadow-xl transition-all flex items-center justify-center group"
            aria-label="통화 종료"
          >
            <img
              src={dialIcon}
              alt="통화 종료"
              className="w-10  transform group-hover:scale-110 transition-transform"
            />
          </button>
        </div>

        {/* 안내 텍스트 */}
        <p className="text-center text-gray-500 text-sm mt-6">
          상대방의 응답을 기다리고 있습니다
        </p>
      </div>
    </div>
  );
}
