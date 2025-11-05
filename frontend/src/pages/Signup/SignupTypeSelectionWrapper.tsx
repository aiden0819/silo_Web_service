import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SignupTypeSelection from "./SignupTypeSelection";

export default function SignupTypeSelectionWrapper() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string>("환자");

  const handleNext = () => {
    navigate("/signup/form", {
      state: {
        type: selected,
        step: 1,
      },
    });
  };

  const setForm = (updater: (prev: { type: string }) => { type: string }) => {
    // 임시로 type만 업데이트
    if (typeof updater === "function") {
      const result = updater({ type: selected });
      setSelected(result.type);
    }
  };

  return (
    <div className="min-h-screen relative">
      <SignupTypeSelection
        selected={selected}
        setSelected={setSelected}
        setForm={setForm}
        onNext={handleNext}
      />
      <div className="fixed bottom-0 left-0 w-full h-2 bg-gray-200">
        <div
          className="h-full bg-[#FF9500] transition-all duration-300"
          style={{ width: "50%" }}
        />
      </div>
    </div>
  );
}
