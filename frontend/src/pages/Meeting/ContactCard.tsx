// src/pages/Meeting/ContactCard.tsx
import { MainButton, SecondaryButton } from "../../components/Buttons";

interface ContactCardProps {
  contact: {
    id: string;
    name: string;
    role: "보호자" | "재활사";
    isOnline: boolean;
  };
  onCall: (contact: ContactCardProps["contact"]) => void;
}

export default function ContactCard({ contact, onCall }: ContactCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm transition-all">
      {/* 프로필 이미지 */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-[140px] h-[140px] mb-2">
          <div className="w-full h-full rounded-full overflow-hidden bg-gray-100">
            {/* 실루엣 SVG */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="50" fill="#d1d5db" />
              <circle cx="50" cy="40" r="18" fill="#000" />
              <ellipse cx="50" cy="85" rx="35" ry="30" fill="#000" />
            </svg>
          </div>
          {/* 온라인 상태 표시 */}
          <div
            className={`absolute bottom-2 right-2 w-6 h-6 rounded-full border-[3px] border-white ${
              contact.isOnline ? "bg-green-500" : "bg-gray-800"
            }`}
          />
        </div>

        {/* 이름 */}
        <div className="text-2xl font-bold text-[#0a0a0a]">{contact.name}</div>

        {/* 역할 배지 */}
        <div className="px-5 py-1.5 bg-amber-100 text-amber-900 rounded-full text-sm font-semibold">
          {contact.role}
        </div>

        {/* 온라인 상태 텍스트 */}
        <div className="text-sm mt-1">
          {contact.isOnline ? (
            <div className="text-green-700 font-semibold flex items-center gap-1.5">
              <span className="text-green-500 text-xs">●</span> 현재 접속 중
            </div>
          ) : (
            <div className="text-gray-600 font-semibold flex items-center gap-1.5">
              <span className="text-gray-800 text-xs">●</span> 오프라인
            </div>
          )}
        </div>

        {/* 통화하기 버튼 */}
        <div className="w-full mt-4">
          {contact.isOnline ? (
            <MainButton onClick={() => onCall(contact)} className="w-full">
              <span className="text-lg">📞</span>
              통화하기
            </MainButton>
          ) : (
            <SecondaryButton disabled={true} className="w-full">
              <span className="text-lg">📞</span>
              통화하기
            </SecondaryButton>
          )}
        </div>

        {/* 오프라인 메시지 */}
        {!contact.isOnline && (
          <div className="text-[13px] text-gray-400 mt-3 text-center">
            현재 접속 중이 아닙니다.
          </div>
        )}
      </div>
    </div>
  );
}

