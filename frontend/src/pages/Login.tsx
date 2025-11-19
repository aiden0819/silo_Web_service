// src/pages/Login.tsx
import { Link } from "react-router-dom";
import { type ReactNode, type FormEvent } from "react";
import { MainButton } from "../components/Buttons";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  return (
    <section className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-[400px] max-w-[90vw]">
        <h1 className="text-center text-[48px] font-extrabold mb-4 tracking-tight">
          <span className="text-[#FF9500] font-partial font-normal">
            실어시러
          </span>
        </h1>
        <p className="text-center text-[16px] text-gray-600 mb-12">
          더 빠르게 일상으로 돌아갈 수 있도록 도와드립니다.
        </p>

        <form
          className="flex flex-col gap-6"
          onSubmit={(e: FormEvent) => e.preventDefault()}
        >
          <Field label="아이디">
            <input
              className="w-full h-12 border-2 border-gray-400 rounded-lg px-4 text-base bg-white focus:outline-none focus:border-orange-500 transition-colors shadow-sm"
              type="text"
              placeholder="ID"
              style={{
                borderRadius: "8px",
                border: "2px solid #9CA3AF",
                padding: "0 16px",
                height: "48px",
                fontSize: "16px",
              }}
            />
          </Field>
          <Field label="비밀번호">
            <input
              className="w-full h-12 border-2 border-gray-400 rounded-lg px-4 text-base bg-white focus:outline-none focus:border-orange-500 transition-colors shadow-sm"
              type="password"
              placeholder="Password"
              style={{
                borderRadius: "8px",
                border: "2px solid #9CA3AF",
                padding: "0 16px",
                height: "48px",
                fontSize: "16px",
              }}
            />
          </Field>
          <MainButton type="submit" onClick={() => navigate("/home")}>
            로그인
          </MainButton>
        </form>

        <div className="mt-6 text-base text-gray-600 flex gap-2 justify-center">
          <span>계정이 아직 없으신가요?</span>
          <Link
            to="/signup"
            className="text-gray-900 underline hover:text-orange-500 transition-colors"
          >
            회원가입
          </Link>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  label: string;
  children: ReactNode;
}

function Field({ label, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm text-gray-800 font-medium">{label}</span>
      {children}
    </label>
  );
}
