// src/pages/Signup.jsx
import { useState } from "react";
import { PrimaryButton, SecondaryButton } from "../components/Buttons";

export default function Signup() {
  const [selected, setSelected] = useState("환자"); // 기본 선택값
  const [step, setStep] = useState(0); // 0: 유형 선택, 1: 정보 입력
  const totalSteps = 2;

  const [form, setForm] = useState({
    name: "",
    gender: "",
    dob: "",
    country: "+82",
    phone: "",
    emailId: "",
    emailDomain: "",
    userId: "",
    password: "",
    type: "환자",
  });

  const [idCheckLoading, setIdCheckLoading] = useState(false);
  const [isIdAvailable, setIsIdAvailable] = useState(null); // null | boolean

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    alert("회원가입 완료!\n" + JSON.stringify(form, null, 2));
  };

  return (
    <div className="su-wrap">
      {step === 0 && (
        <div className="su-heroCenter">
          <h3 className="su-heroTitle">회원가입</h3>
          <p className="su-heroSubtitle">회원 유형을 선택해 주세요</p>
          <div className="su-grid3">
            {["환자", "보호자", "재활사"].map((t) => (
              <button
                key={t}
                onClick={() => {
                  setSelected(t);
                  setForm((f) => ({ ...f, type: t }));
                }}
                className="su-card"
                style={{
                  borderColor:
                    selected === t ? "var(--brand-orange)" : "#e5e7eb",
                  boxShadow:
                    selected === t ? "0 0 0 2px rgba(255,149,0,.16)" : "none",
                }}
              >
                <span className="su-cardLabel">{t}</span>
              </button>
            ))}
          </div>
          <div className="su-navRowCenter">
            <PrimaryButton
              onClick={() => setStep(1)}
              style={{ minWidth: 520, maxWidth: "92vw" }}
            >
              다음
            </PrimaryButton>
          </div>
          <div className="su-loginHint">
            기존 계정이 있으신가요?{" "}
            <a href="/login" style={{ textDecoration: "underline" }}>
              로그인
            </a>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="su-formWrap">
          <h2 className="su-formTitle">{selected} 회원 정보 입력</h2>
          <hr className="su-divider" />

          <form onSubmit={submit}>
            {/* 이름 + 성별 (한 줄) */}
            <Row label={<Required>이름</Required>}>
              <div className="su-inlineGroup">
                <input
                  className="su-input su-flex1"
                  placeholder="이름을 입력해 주세요."
                  value={form.name}
                  onChange={update("name")}
                  required
                />
                <select
                  className="su-input su-maxw-140"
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
              <div className="su-inlineGroup">
                <input
                  className="su-input su-flex1"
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
                  className="su-secondaryBtn"
                  onClick={async () => {
                    if (!form.userId) return;
                    setIdCheckLoading(true);
                    await new Promise((r) => setTimeout(r, 500));
                    setIdCheckLoading(false);
                    // mock rule: 3자 이상이고 숫자/영문 조합이면 사용 가능
                    const ok = /^[a-zA-Z0-9_]{3,}$/.test(form.userId);
                    setIsIdAvailable(ok);
                  }}
                  disabled={idCheckLoading}
                >
                  {idCheckLoading ? "확인 중..." : "중복확인"}
                </button>
              </div>
              {isIdAvailable != null && (
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 12,
                    color: isIdAvailable ? "var(--brand-orange)" : "#ef4444",
                  }}
                >
                  {isIdAvailable
                    ? "사용 가능한 아이디입니다."
                    : "아이디를 다시 확인해 주세요."}
                </div>
              )}
            </Row>

            {/* 비밀번호 */}
            <Row label={<Required>비밀번호</Required>}>
              <input
                className="su-input"
                type="password"
                placeholder="비밀번호를 입력해 주세요."
                value={form.password}
                onChange={update("password")}
                required
              />
            </Row>

            {/* 생년월일 */}
            <Row label={<Required>생년월일</Required>}>
              <input
                className="su-input"
                type="date"
                value={form.dob}
                onChange={update("dob")}
                required
              />
            </Row>

            {/* 연락처: 국가코드 + 번호 + 인증번호 전송 */}
            <Row label={<Required>연락처</Required>}>
              <div className="su-inlineGroup">
                <select
                  className="su-input su-maxw-160"
                  value={form.country}
                  onChange={update("country")}
                >
                  <option value="+82">대한민국 +82</option>
                  <option value="+81">일본 +81</option>
                  <option value="+1">미국 +1</option>
                </select>

                <input
                  className="su-input su-flex1"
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

                <button type="button" className="su-secondaryBtn">
                  인증번호 전송
                </button>
              </div>
            </Row>

            {/* 이메일: 아이디 + @ + 도메인 입력/선택 */}
            <Row label={<Required>이메일</Required>}>
              <div className="su-inlineGroup">
                <input
                  className="su-input su-flex1"
                  placeholder="이메일 아이디"
                  value={form.emailId}
                  onChange={update("emailId")}
                  required
                />
                <span style={{ margin: "0 6px" }}>@</span>
                <input
                  className="su-input su-flex1"
                  placeholder="도메인 입력"
                  value={form.emailDomain}
                  onChange={update("emailDomain")}
                  required
                />
                <select
                  className="su-input su-maxw-160"
                  onChange={(e) =>
                    setForm((f) => ({ ...f, emailDomain: e.target.value }))
                  }
                >
                  <option value="">직접 입력</option>
                  <option value="gmail.com">gmail.com</option>
                  <option value="naver.com">naver.com</option>
                  <option value="daum.net">daum.net</option>
                </select>
              </div>
            </Row>

            <div className="su-navRow">
              <SecondaryButton type="button" onClick={() => setStep(0)}>
                이전
              </SecondaryButton>
              <PrimaryButton type="submit">회원가입</PrimaryButton>
            </div>
          </form>
        </div>
      )}

      <div className="su-progressTrack">
        <div
          className="su-progressFill"
          style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="su-row">
      <div className="su-colLabel">{label}</div>
      <div className="su-colField">{children}</div>
    </div>
  );
}

function Required({ children }) {
  return (
    <span>
      {children}
      <span style={{ color: "#ef4444" }}>*</span>
    </span>
  );
}
