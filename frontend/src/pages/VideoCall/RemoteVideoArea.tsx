// src/pages/VideoCall/RemoteVideoArea.tsx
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
            <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-full flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="50" r="50" fill="#d1d5db" />
                <circle cx="50" cy="40" r="18" fill="#000" />
                <ellipse cx="50" cy="85" rx="35" ry="30" fill="#000" />
              </svg>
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
