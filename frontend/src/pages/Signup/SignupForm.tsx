import {
  useState,
  type ReactNode,
  type FormEvent,
  type ChangeEvent,
  type Dispatch,
  type SetStateAction,
} from "react";
import { MainButton, SecondaryButton } from "../../components/Buttons";
import authService from "../../services/authService";

export interface SignupFormData {
  name: string;
  gender: string;
  dob: string;
  country: string;
  phone: string;
  email: string;
  userId: string;
  password: string;
  passwordConfirm: string;
  type: string;
}

interface SignupFormProps {
  selected: string;
  form: SignupFormData;
  setForm: Dispatch<SetStateAction<SignupFormData>>;
  onSubmit: (e: FormEvent) => void;
  onPrevious: () => void;
  isSubmitting?: boolean;
}

export default function SignupForm({
  selected,
  form,
  setForm,
  onSubmit,
  onPrevious,
  isSubmitting = false,
}: SignupFormProps) {
  const [idCheckLoading, setIdCheckLoading] = useState<boolean>(false);
  const [isIdAvailable, setIsIdAvailable] = useState<boolean | null>(null); // null | boolean
  // 이메일 중복확인 관련 state는 주석처리 (백엔드 API 없음)
  // const [emailCheckLoading, setEmailCheckLoading] = useState<boolean>(false);
  // const [isEmailAvailable, setIsEmailAvailable] = useState<boolean | null>(
  //   null
  // ); // null | boolean

  const update =
    (k: keyof SignupFormData) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h2 className="text-2xl font-bold mb-2">{selected} 회원 정보 입력</h2>
      <hr className="border-t border-gray-300 mb-6" />

      <form onSubmit={onSubmit}>
        {/* 이름 + 성별 (한 줄) */}
        <Row label={<Required>이름</Required>}>
          <div className="flex gap-3">
            <input
              className="flex-1 h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF9500] transition-colors"
              placeholder="이름을 입력해 주세요."
              value={form.name}
              onChange={update("name")}
              required
            />
            <select
              className="w-[140px] h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF9500] transition-colors"
              value={form.gender}
              onChange={update("gender")}
              required
            >
              <option value="">성별</option>
              <option value="남성">남성</option>
              <option value="여성">여성</option>
            </select>
          </div>
        </Row>

        {/* 아이디 + 중복확인 */}
        <Row label={<Required>아이디</Required>}>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <input
                className="flex-1 h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF9500] transition-colors"
                placeholder="아이디를 입력해 주세요."
                value={form.userId}
                onChange={(e) => {
                  setForm((f) => ({ ...f, userId: e.target.value }));
                  setIsIdAvailable(null);
                }}
                required
              />
              <button
                type="button"
                className="h-12 px-6 border-2 border-[#FF9500] bg-white text-[#FF9500] rounded-lg font-bold hover:bg-[#FF9500] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={async () => {
                  if (!form.userId) return;

                  setIdCheckLoading(true);

                  const result = await authService.checkDuplicate(form.userId);

                  if (result.ok) {
                    // available이 true면 사용 가능 (사용자가 없음)
                    setIsIdAvailable(result.available);
                  } else {
                    setIsIdAvailable(false);
                  }

                  setIdCheckLoading(false);
                }}
                disabled={idCheckLoading || isSubmitting}
              >
                {idCheckLoading ? "확인 중..." : "중복확인"}
              </button>
            </div>
            {isIdAvailable != null && (
              <div
                className={`text-xs ${
                  isIdAvailable ? "text-[#FF9500]" : "text-red-500"
                }`}
              >
                {isIdAvailable
                  ? "사용 가능한 아이디입니다."
                  : "아이디를 다시 확인해 주세요."}
              </div>
            )}
          </div>
        </Row>

        {/* 비밀번호 */}
        <Row label={<Required>비밀번호</Required>}>
          <input
            className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF9500] transition-colors"
            type="password"
            placeholder="비밀번호를 입력해 주세요."
            value={form.password}
            onChange={update("password")}
            required
          />
        </Row>

        {/* 비밀번호 확인 */}
        <Row label={<Required>비밀번호 확인</Required>}>
          <div className="flex flex-col gap-2">
            <input
              className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF9500] transition-colors"
              type="password"
              placeholder="비밀번호를 다시 입력해 주세요."
              value={form.passwordConfirm}
              onChange={update("passwordConfirm")}
              required
            />
            {form.passwordConfirm && (
              <div
                className={`text-xs ${
                  form.password === form.passwordConfirm
                    ? "text-[#FF9500]"
                    : "text-red-500"
                }`}
              >
                {form.password === form.passwordConfirm
                  ? "비밀번호가 일치합니다."
                  : "비밀번호가 일치하지 않습니다."}
              </div>
            )}
          </div>
        </Row>

        {/* 생년월일 */}
        <Row label={<Required>생년월일</Required>}>
          <input
            className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF9500] transition-colors"
            type="date"
            value={form.dob}
            onChange={update("dob")}
            required
          />
        </Row>

        {/* 연락처: 국가코드 + 번호 */}
        <Row label={<Required>연락처</Required>}>
          <div className="flex gap-3">
            <select
              className="w-[160px] h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF9500] transition-colors"
              value={form.country}
              onChange={update("country")}
            >
              <option value="+82">대한민국 +82</option>
              <option value="+81">일본 +81</option>
              <option value="+1">미국 +1</option>
            </select>

            <input
              className="flex-1 h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF9500] transition-colors"
              placeholder="'-'를 제외한 숫자만 입력"
              value={form.phone}
              onChange={(e) => {
                // 숫자만 허용
                const onlyNum = e.target.value.replace(/\D/g, "");
                setForm((f) => ({ ...f, phone: onlyNum }));
              }}
              maxLength={15}
              required
            />
          </div>
        </Row>

        {/* 이메일 */}
        <Row label={<Required>이메일</Required>}>
          <input
            className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF9500] transition-colors"
            type="email"
            placeholder="이메일"
            value={form.email}
            onChange={update("email")}
            required
          />
          {/* 이메일 중복확인 기능은 백엔드 API가 없어서 주석처리
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <input
                className="flex-1 h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF9500] transition-colors"
                type="email"
                placeholder="이메일"
                value={form.email}
                onChange={(e) => {
                  setForm((f) => ({ ...f, email: e.target.value }));
                  setIsEmailAvailable(null);
                }}
                required
              />
              <button
                type="button"
                className="h-12 px-6 border-2 border-[#FF9500] bg-white text-[#FF9500] rounded-lg font-bold hover:bg-[#FF9500] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={async () => {
                  if (!form.email) return;
                  setEmailCheckLoading(true);
                  await new Promise((r) => setTimeout(r, 500));
                  setEmailCheckLoading(false);
                  // mock rule: 유효한 이메일 형식이면 사용 가능
                  const emailRegex =
                    /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                  const ok = emailRegex.test(form.email);
                  setIsEmailAvailable(ok);
                }}
                disabled={emailCheckLoading}
              >
                {emailCheckLoading ? "확인 중..." : "중복확인"}
              </button>
            </div>
            {isEmailAvailable != null && (
              <div
                className={`text-xs ${
                  isEmailAvailable ? "text-[#FF9500]" : "text-red-500"
                }`}
              >
                {isEmailAvailable
                  ? "사용 가능한 이메일입니다."
                  : "이메일을 다시 확인해 주세요."}
              </div>
            )}
          </div>
          */}
        </Row>

        <div className="flex gap-4 mt-8">
          <SecondaryButton
            type="button"
            onClick={onPrevious}
            disabled={isSubmitting}
          >
            이전
          </SecondaryButton>
          <MainButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? "가입 중..." : "회원가입"}
          </MainButton>
        </div>
      </form>
    </div>
  );
}

interface RowProps {
  label: ReactNode;
  children: ReactNode;
}

function Row({ label, children }: RowProps) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-4 items-start mb-6">
      <div className="text-sm font-medium text-gray-700 pt-3">{label}</div>
      <div className="w-full">{children}</div>
    </div>
  );
}

interface RequiredProps {
  children: ReactNode;
}

function Required({ children }: RequiredProps) {
  return (
    <span>
      {children}
      <span className="text-red-500">*</span>
    </span>
  );
}
