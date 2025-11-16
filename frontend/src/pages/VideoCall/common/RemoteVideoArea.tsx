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
    <div className="flex-1 bg-gray-900 rounded-2xl overflow-hidden relative">
      <div className="absolute inset-0 flex items-center justify-center">
        {/* 실제 비디오 스트림이 여기에 들어갈 예정 */}
        <div className="w-full h-full bg-linear-to-br from-blue-400 to-blue-600 flex items-center justify-center">
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-full overflow-hidden flex items-center justify-center">
              <img src={personIcon} alt="프로필" className="w-full h-full object-cover" />
            </div>
            <div className="text-white font-bold text-xl">{contact.name}</div>
          </div>
        </div>
      </div>

      {/* 이름 태그 */}
      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-lg">
        <div className="text-white text-sm font-semibold">{contact.name}</div>
      </div>
    </div>
  );
}

