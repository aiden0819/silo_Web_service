import greetGif from "/greet1.gif";
import { useNavigate } from "react-router-dom";
import { PrimaryButton } from "../components/Buttons";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <section style={S.wrap}>
      <div style={S.colImg}>
        <img src={greetGif} alt="캐릭터" style={S.img} />
      </div>
      <div style={S.colText}>
        <h1 style={S.title}>
          어려운 언어 치료, <span className="brand">실어시러</span>와 함께라면 쉬워집니다.
        </h1>

        <p style={S.subtitle}>
          교안 제작, 학습 관리 등 언어치료의 번거로움을 해소해드립니다.
        </p>

        <ul style={S.bullets}>
          <li>직관적인 화상통화 UI</li>
          <li>AI 교안 생성</li>
          <li>쉬운 복습 시스템</li>
          <li>대시보드를 통한 학습 진척도 확인</li>
        </ul>
        <PrimaryButton onClick={() => navigate("/signup")} style={{ marginTop: 20 }}>시작하기</PrimaryButton>
      </div>
    </section>
  );
}

const S = {
  wrap: {
    maxWidth: 1120,
    margin: "0 auto",
    padding: "20px 20px 72px",
    minHeight: "100vh",
    display: "grid",
    gridTemplateColumns: "420px 1fr",
    alignItems: "center",
    gap: 24,
  },
  colImg: { display: "flex", justifyContent: "center" },
  img: { width: 320, height: "auto", objectFit: "contain" },
  colText: {},
  kicker: { fontSize: 12, color: "#6b7280", marginBottom: 8 },
  title: { fontSize: 26, fontWeight: 900, lineHeight: 1.25, margin: "6px 0 12px", whiteSpace: "nowrap" },
  subtitle: { fontSize: 14, color: "#6b7280", marginBottom: 14 },
  bullets: { margin: 0, paddingLeft: 20, listStyle: "disc", listStylePosition: "outside", display: "grid", gap: 6, color: "#9ca3af", fontSize: 14 },
  cta: {
    marginTop: 18,
    height: 48,
    padding: "0 22px",
    borderRadius: 10,
    border: "1px solid var(--brand-orange)",
    background: "var(--brand-orange)",
    color: "#fff",
    fontWeight: 800,
    cursor: "pointer",
    boxShadow: "0 6px 0 rgba(0,0,0,.18)",
  },
};


