import peopleImg from "../assets/images/home_image/people.png";
import { MainButton, SecondaryButton } from "../components/Buttons";
import { useState } from "react";

export default function Profile() {
  const [isTherapistModalOpen, setTherapistModalOpen] = useState(false);
  const [therapistIdInput, setTherapistIdInput] = useState("");
  const [therapists, setTherapists] = useState<string[]>([
    "박재활(park1010)",
    "이재활(lee1111)",
  ]);

  const [isGuardianModalOpen, setGuardianModalOpen] = useState(false);
  const [guardianIdInput, setGuardianIdInput] = useState("");
  const [guardians, setGuardians] = useState<string[]>(["김보호(kim1212)"]);

  function removeTherapist(name: string) {
    setTherapists((prev) => prev.filter((t) => t !== name));
  }

  function removeGuardian(name: string) {
    setGuardians((prev) => prev.filter((g) => g !== name));
  }

  return (
    <div className="max-w-[900px] mx-auto">
      <h1 className="text-[28px] font-extrabold mb-4">프로필</h1>

      <div className="border border-gray-200 rounded-xl bg-white p-5">
        <div className="grid grid-cols-[160px_1fr] gap-6">
          {/* Avatar */}
          <div className="flex items-start">
            <div className="w-[160px] h-[160px] rounded-full bg-gray-100 border border-gray-200 overflow-hidden flex items-center justify-center">
              <img
                src={peopleImg}
                alt="avatar"
                className="w-[120px] h-[120px] object-contain"
              />
            </div>
          </div>

          {/* Details */}
          <div className="space-y-4">
            <Row label="이름" value="김환자" />
            <Row label="아이디" value="kim1234" />
            <Row label="이메일" value="kim1234@naver.com" />

            <div className="pt-1">
              <SecondaryButton className="h-9 px-3 rounded-[10px] shadow-[0_6px_0_#e76b3f] hover:shadow-[0_3px_0_#e76b3f]">
                비밀번호 변경
              </SecondaryButton>
            </div>

            <div className="grid grid-cols-[90px_1fr_auto] items-center gap-3 pt-2">
              <span className="text-gray-700">재활단계</span>
              <span className="text-gray-900 font-semibold">상</span>
              <MainButton className="h-9 px-3 rounded-[10px] shadow-[0_6px_0_#e76b3f] hover:shadow-[0_3px_0_#e76b3f]">
                진단하기
              </MainButton>
            </div>

            <div className="grid grid-cols-[110px_1fr_auto] items-center gap-3">
              <span className="text-gray-700">연결된 보호자</span>
              <span className="text-gray-900">
                {guardians.length > 0 ? guardians[0] : "-"}
              </span>
              <MainButton
                className="h-9 px-3 rounded-[10px] shadow-[0_6px_0_#e76b3f] hover:shadow-[0_3px_0_#e76b3f]"
                onClick={() => setGuardianModalOpen(true)}
              >
                수정하기
              </MainButton>
            </div>

            <div className="grid grid-cols-[110px_1fr_auto] items-center gap-3">
              <span className="text-gray-700">연결된 재활사</span>
              <span className="text-gray-900">박재활(park1010)</span>
              <MainButton
                className="h-9 px-3 rounded-[10px] shadow-[0_6px_0_#e76b3f] hover:shadow-[0_3px_0_#e76b3f]"
                onClick={() => setTherapistModalOpen(true)}
              >
                수정하기
              </MainButton>
            </div>
          </div>
        </div>
      </div>

      {/* 재활사 수정 모달*/}
      {isTherapistModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setTherapistModalOpen(false)}
          />
          <div className="relative z-10 w-[720px] max-w-[92vw] rounded-2xl bg-white p-6 shadow-lg border border-gray-200">
            <h2 className="text-[22px] font-extrabold text-center mb-6">
              연결된 재활사 수정
            </h2>

            {/* Add therapist */}
            <div className="flex items-center gap-2 mb-5">
              <input
                className="flex-1 h-10 rounded-[10px] border border-gray-300 px-3 outline-none"
                placeholder="재활사 아이디"
                value={therapistIdInput}
                onChange={(e) => setTherapistIdInput(e.target.value)}
              />
              <MainButton
                className="h-10 px-4 rounded-[10px]"
                onClick={() => {
                  if (!therapistIdInput.trim()) return;
                  setTherapists((prev) => [...prev, therapistIdInput.trim()]);
                  setTherapistIdInput("");
                }}
              >
                추가하기
              </MainButton>
            </div>

            {/* Existing list */}
            <div className="space-y-3 mb-6">
              {therapists.map((t) => (
                <div
                  key={t}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="text-gray-900">{t}</span>
                  <SecondaryButton
                    className="h-9 px-3 rounded-[10px]"
                    onClick={() => removeTherapist(t)}
                  >
                    삭제하기
                  </SecondaryButton>
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <SecondaryButton
                className="w-[420px] h-11 rounded-[10px]"
                onClick={() => setTherapistModalOpen(false)}
              >
                닫기
              </SecondaryButton>
            </div>
          </div>
        </div>
      )}

      {/* 보호자 수정 모달*/}
      {isGuardianModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setGuardianModalOpen(false)}
          />
          <div className="relative z-10 w-[720px] max-w-[92vw] rounded-2xl bg-white p-6 shadow-lg border border-gray-200">
            <h2 className="text-[22px] font-extrabold text-center mb-6">
              연결된 보호자 수정
            </h2>

            {/* Add guardian */}
            <div className="flex items-center gap-2 mb-5">
              <input
                className="flex-1 h-10 rounded-[10px] border border-gray-300 px-3 outline-none"
                placeholder="보호자 아이디"
                value={guardianIdInput}
                onChange={(e) => setGuardianIdInput(e.target.value)}
              />
              <MainButton
                className="h-10 px-4 rounded-[10px]"
                onClick={() => {
                  if (!guardianIdInput.trim()) return;
                  setGuardians((prev) => [...prev, guardianIdInput.trim()]);
                  setGuardianIdInput("");
                }}
              >
                추가하기
              </MainButton>
            </div>

            {/* Existing list */}
            <div className="space-y-3 mb-6">
              {guardians.map((g) => (
                <div
                  key={g}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="text-gray-900">{g}</span>
                  <SecondaryButton
                    className="h-9 px-3 rounded-[10px]"
                    onClick={() => removeGuardian(g)}
                  >
                    삭제하기
                  </SecondaryButton>
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <SecondaryButton
                className="w-[420px] h-11 rounded-[10px]"
                onClick={() => setGuardianModalOpen(false)}
              >
                닫기
              </SecondaryButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[90px_1fr] gap-3 items-center">
      <span className="text-gray-700">{label}</span>
      <span className="text-gray-900 font-semibold">{value}</span>
    </div>
  );
}


