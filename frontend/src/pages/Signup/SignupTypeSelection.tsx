import { type Dispatch, type SetStateAction } from "react";
import { MainButton } from "../../components/Buttons";

interface SignupTypeSelectionProps {
  selected: string;
  setSelected: Dispatch<SetStateAction<string>>;
  setForm: (updater: (prev: { type: string }) => { type: string }) => void;
  onNext: () => void;
}

export default function SignupTypeSelection({
  selected,
  setSelected,
  setForm,
  onNext,
}: SignupTypeSelectionProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
      <h3 className="text-3xl font-bold mb-3">회원가입</h3>
      <p className="text-gray-600 mb-8">회원 유형을 선택해 주세요</p>
      <div className="grid grid-cols-3 gap-6 w-full max-w-2xl mb-8">
        {["환자", "보호자", "재활사"].map((t) => (
          <button
            key={t}
            onClick={() => {
              setSelected(t);
              setForm((f) => ({ ...f, type: t }));
            }}
            className={`h-32 rounded-2xl border-2 font-bold text-lg transition-all ${
              selected === t
                ? "border-[#FF9500] bg-orange-50 shadow-[0_0_0_2px_rgba(255,149,0,0.16)]"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
          >
            <span>{t}</span>
          </button>
        ))}
      </div>
      <div className="flex justify-center w-full max-w-2xl">
        <MainButton onClick={onNext} className="w-full max-w-[520px]">
          다음
        </MainButton>
      </div>
      <div className="mt-6 text-gray-600">
        기존 계정이 있으신가요?{" "}
        <a href="/login" className="underline hover:text-[#FF9500]">
          로그인
        </a>
      </div>
    </div>
  );
}
