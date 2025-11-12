// src/pages/Meeting/AddContactSection.tsx
import { SecondaryButton } from "../../components/Buttons";

interface AddContactSectionProps {
  onAddContact: () => void;
}

export default function AddContactSection({
  onAddContact,
}: AddContactSectionProps) {
  return (
    <div className="bg-white border-2 border-dashed border-gray-300 rounded-2xl p-8 flex flex-col items-center justify-center gap-5 min-h-[400px]">
      <div className="text-base font-semibold text-gray-700 text-center">
        보호자나 재활사가 보이지 않나요?
      </div>
      <div className="text-[72px] text-gray-300 font-light leading-none">
        +
      </div>
      <SecondaryButton onClick={onAddContact}>
        보호자/재활사 연결하러 가기
      </SecondaryButton>
    </div>
  );
}

