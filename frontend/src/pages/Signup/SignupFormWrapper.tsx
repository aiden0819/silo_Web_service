import { useState, useEffect, type FormEvent } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import SignupForm, { type SignupFormData } from "./SignupForm";
import Toast from "../../components/Toast";
import authService from "../../services/authService";

interface LocationState {
  type?: string;
}

interface ToastState {
  message: string;
  type: "success" | "error" | "info";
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

  const [toast, setToast] = useState<ToastState | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setForm((f) => ({ ...f, type: selectedType }));
  }, [selectedType]);

  const showToast = (message: string, type: "success" | "error" | "info") => {
    setToast({ message, type });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // 유효성 검사
    if (!form.userId || !form.password) {
      showToast("아이디와 비밀번호를 입력해주세요.", "error");
      return;
    }

    if (form.password !== form.passwordConfirm) {
      showToast("비밀번호가 일치하지 않습니다.", "error");
      return;
    }

    if (form.password.length < 4) {
      showToast("비밀번호는 4자 이상이어야 합니다.", "error");
      return;
    }

    setIsSubmitting(true);

    const result = await authService.signup({
      userId: form.userId,
      password: form.password,
    });

    if (result.ok) {
      showToast("회원가입이 완료되었습니다!", "success");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } else {
      showToast(result.error || "회원가입에 실패했습니다.", "error");
      setIsSubmitting(false);
    }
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
        isSubmitting={isSubmitting}
      />
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <div className="fixed bottom-0 left-0 w-full h-2 bg-gray-200">
        <div
          className="h-full bg-[#FF9500] transition-all duration-300"
          style={{ width: "100%" }}
        />
      </div>
    </div>
  );
}
