// src/pages/VideoCall/common/RemoteVideoArea.tsx
import personIcon from "../../../assets/images/icons/person.svg";

interface RemoteVideoAreaProps {
  contact: {
    name: string;
    role: string;
  };
}

export default function RemoteVideoArea({ contact }: RemoteVideoAreaProps) {
  return (
    <div className="w-full h-full aspect-video bg-gray-900 rounded-2xl overflow-hidden relative">
      <div className="absolute inset-0 flex items-center justify-center">
        {/* 실제 비디오 스트림이 여기에 들어갈 예정 */}
        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-2 bg-white rounded-full overflow-hidden flex items-center justify-center">
              <img src={personIcon} alt="프로필" className="w-full h-full object-cover" />
            </div>
            <div className="text-white font-semibold text-base">{contact.name}</div>
          </div>
        </div>
      </div>

      {/* 이름 태그 */}
      <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg z-10">
        <div className="text-white text-xs font-semibold">{contact.name}</div>
      </div>
    </div>
  );
}

