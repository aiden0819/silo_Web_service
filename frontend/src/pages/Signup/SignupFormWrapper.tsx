import { useState, useEffect, type FormEvent } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import SignupForm, { type SignupFormData } from "./SignupForm";

interface LocationState {
  type?: string;
}

export default function SignupFormWrapper() {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedType = (location.state as LocationState)?.type || "환자";

  const [form, setForm] = useState<SignupFormData>({
    name: "",
    gender: "",
    dob: "",
    country: "+82",
    phone: "",
    email: "",
    userId: "",
    password: "",
    passwordConfirm: "",
    type: selectedType,
  });

  useEffect(() => {
    setForm((f) => ({ ...f, type: selectedType }));
  }, [selectedType]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert("회원가입 완료!\n" + JSON.stringify(form, null, 2));
    navigate("/login");
  };

  const handlePrevious = () => {
    navigate("/signup/type");
  };

  return (
    <div className="min-h-screen relative pb-8">
      <SignupForm
        selected={selectedType}
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
        onPrevious={handlePrevious}
      />
      <div className="fixed bottom-0 left-0 w-full h-2 bg-gray-200">
        <div
          className="h-full bg-[#FF9500] transition-all duration-300"
          style={{ width: "100%" }}
        />
      </div>
    </div>
  );
}
