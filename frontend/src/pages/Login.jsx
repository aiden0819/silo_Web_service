// src/pages/Login.jsx
import { Link } from "react-router-dom";
import { PrimaryButton } from "../components/Buttons";

export default function Login() {
  return (
    <section style={styles.sectionCenter}>
      <div style={styles.card}>
        <h1 style={styles.title}><span className="brand">실어시러</span></h1>
        <p style={styles.subtitle}>
          더 빠르게 일상으로 돌아갈 수 있도록 도와드립니다.
        </p>

        <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
          <Field label="아이디">
            <input style={styles.input} type="text" placeholder="ID" />
          </Field>
          <Field label="비밀번호">
            <input style={styles.input} type="password" placeholder="Password" />
          </Field>
          <PrimaryButton type="submit">로그인</PrimaryButton>
        </form>

        <div style={styles.switchRow}>
          <span>계정이 아직 없으신가요?</span>
          <Link to="/signup" style={styles.link}>
            회원가입
          </Link>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label style={styles.labelWrap}>
      <span style={styles.label}>{label}</span>
      {children}
    </label>
  );
}

const styles = {
  sectionCenter: {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    minHeight: "calc(100vh - 120px)",
    paddingTop: 100,
  },
  card: {
    width: 560,
    maxWidth: "94vw",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 24,
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
    background: "#fff",
  },
  title: {
    textAlign: "center",
    fontSize: 32,
    fontWeight: 800,
    marginBottom: 8,
    letterSpacing: "-0.02em",
  },
  subtitle: {
    textAlign: "center",
    fontSize: 13,
    color: "#6b7280",
    marginBottom: 24,
  },
  form: { display: "flex", flexDirection: "column", gap: 12 },
  labelWrap: { display: "flex", flexDirection: "column", gap: 6 },
  label: { fontSize: 12, color: "#374151" },
  input: {
    height: 40,
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    padding: "0 12px",
    fontSize: 14,
  },
  primaryBtn: {
    marginTop: 4,
    height: 48,
    borderRadius: 8,
    border: "1px solid var(--brand-orange)",
    background: "var(--brand-orange)",
    color: "#fff",
    fontWeight: 800,
    cursor: "pointer",
  },
  switchRow: {
    marginTop: 10,
    fontSize: 12,
    color: "#6b7280",
    display: "flex",
    gap: 6,
    justifyContent: "center",
  },
  link: { color: "#111", textDecoration: "underline" },
};
