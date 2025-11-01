// src/pages/Signup.jsx
import { useState } from "react";

export default function Signup() {
  const [selected, setSelected] = useState("환자"); // 기본 선택값

  const [form, setForm] = useState({
    name: "",
    gender: "",
    dob: "",
    country: "+82",
    phone: "",
    emailId: "",
    emailDomain: "",
    type: "환자",
  });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    alert("회원가입 완료!\n" + JSON.stringify(form, null, 2));
  };

  return (
    <div style={styles.wrap}>
      <h3 style={styles.pageTitle}>회원가입</h3>

      {/* 유형 선택 카드 */}
      <div style={styles.grid}>
        {["환자", "보호자"].map((t) => (
          <button
            key={t}
            onClick={() => {
              setSelected(t);
              setForm((f) => ({ ...f, type: t }));
            }}
            style={{
              ...styles.card,
              borderColor: selected === t ? "#2563eb" : "#e5e7eb",
              boxShadow:
                selected === t ? "0 0 0 2px rgba(37,99,235,.1)" : "none",
            }}
          >
            <span style={styles.cardIcon}>{t === "환자" ? "🏥" : "🪪"}</span>
            <span style={styles.cardLabel}>{t} 회원</span>
          </button>
        ))}
      </div>

      {/* 선택 후 폼 */}
      <div style={styles.formWrap}>
        <h2 style={styles.formTitle}>{selected} 회원 정보 입력</h2>
        <hr style={styles.divider} />

        <form onSubmit={submit}>
          {/* 이름 + 성별 (한 줄) */}
          <Row label={<Required>이름</Required>}>
            <div style={styles.inlineGroup}>
              <input
                style={{ ...styles.input, flex: 1 }}
                placeholder="이름을 입력해 주세요."
                value={form.name}
                onChange={update("name")}
                required
              />
              <select
                style={{ ...styles.input, maxWidth: 140 }}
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

          {/* 생년월일 */}
          <Row label={<Required>생년월일</Required>}>
            <input
              style={styles.input}
              type="date"
              value={form.dob}
              onChange={update("dob")}
              required
            />
          </Row>

          {/* 연락처: 국가코드 + 번호 + 인증번호 전송 */}
          <Row label={<Required>연락처</Required>}>
            <div style={styles.inlineGroup}>
              <select
                style={{ ...styles.input, maxWidth: 160 }}
                value={form.country}
                onChange={update("country")}
              >
                <option value="+82">대한민국 +82</option>
                <option value="+81">일본 +81</option>
                <option value="+1">미국 +1</option>
              </select>

              <input
                style={{ ...styles.input, flex: 1 }}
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

              <button type="button" style={styles.secondaryBtn}>
                인증번호 전송
              </button>
            </div>
          </Row>

          {/* 이메일: 아이디 + @ + 도메인 입력/선택 */}
          <Row label={<Required>이메일</Required>}>
            <div style={styles.inlineGroup}>
              <input
                style={{ ...styles.input, flex: 1 }}
                placeholder="이메일 아이디"
                value={form.emailId}
                onChange={update("emailId")}
                required
              />
              <span style={{ margin: "0 6px" }}>@</span>
              <input
                style={{ ...styles.input, flex: 1 }}
                placeholder="도메인 입력"
                value={form.emailDomain}
                onChange={update("emailDomain")}
                required
              />
              <select
                style={{ ...styles.input, maxWidth: 160 }}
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

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button type="submit" style={styles.primaryBtn}>
              회원가입
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div style={styles.row}>
      <div style={styles.colLabel}>{label}</div>
      <div style={styles.colField}>{children}</div>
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

// ---------- Styles ----------
const styles = {
  wrap: { maxWidth: 1120, margin: "0 auto" },
  pageTitle: { fontSize: 28, fontWeight: 800, marginBottom: 12 },
  subtitle: { fontSize: 14, color: "#6b7280", marginBottom: 24 },

  // 카드
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 24,
    marginBottom: 40,
  },
  card: {
    margin:30,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    height: 140,
    border: "2px solid #e5e7eb",
    borderRadius: 12,
    background: "#fff",
    cursor: "pointer",
    transition: "0.2s all",
  },
  cardIcon: { fontSize: 28 },
  cardLabel: { fontSize: 24, fontWeight: 800 },

  // 폼
   formWrap: { marginTop: 90 },
  formTitle: { fontSize: 20, fontWeight: 700, marginBottom: 8 },
  divider: { border: 0, borderTop: "1px solid #111", marginBottom: 24 },
  row: {
    display: "grid",
    gridTemplateColumns: "220px 1fr",
    gap: 24,
    alignItems: "center",
    padding: "16px 0",
    borderBottom: "1px solid #f0f0f0",
  },
  colLabel: { fontSize: 16, fontWeight: 700 },
  colField: {},
  input: {
    height: 44,
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    padding: "0 12px",
    fontSize: 14,
    width: "100%",
  },
  inlineGroup: { display: "flex", alignItems: "center", gap: 12 },
  secondaryBtn: {
    height: 44,
    borderRadius: 8,
    border: "1px solid #2563eb",
    background: "#fff",
    color: "#2563eb",
    fontWeight: 700,
    padding: "0 16px",
    cursor: "pointer",
  },
  primaryBtn: {
    marginTop: 24,
    height: 48,
    borderRadius: 8,
    border: "1px solid #0a0a0a",
    background: "#0a0a0a",
    color: "#fff",
    fontWeight: 800,
    cursor: "pointer",
    padding: "0 24px",
  },
};
