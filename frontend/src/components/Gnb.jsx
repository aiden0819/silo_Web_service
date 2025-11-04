// src/components/Gnb.jsx
import { NavLink } from "react-router-dom";

export default function Gnb() {
  return (
    <aside style={S.wrap}>
      <div>
        <div style={S.logo}>실어증 치료 플랫폼</div>
        <nav style={S.nav}>
          <Item to="/home"      label="홈" />
          <Item to="/together"  label="같이하기" />
          <Item to="/solo"      label="혼자하기" />
          <Item to="/dashboard" label="대시보드" />
          <Item to="/test"      label="평가(Test)" /> {/* 임시로 gnb에 추가 (진단 페이지 테스트용) */}
        </nav>
      </div>

      <div style={S.userRow}>
        <span style={S.userIcon}>👤</span>
        <span>홍길동 님</span>
      </div>
    </aside>
  );
}

function Item({ to, label }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        ...S.item,
        fontWeight: 800,
        color: "#111",
        borderLeft: isActive ? "3px solid #2563eb" : "3px solid transparent",
        background: isActive ? "#f8fafc" : "transparent",
      })}
    >
      {label}
    </NavLink>
  );
}

const S = {
  wrap: {
    width: 220,
    height: "100vh",
    position: "sticky",
    top: 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "16px 12px",
    background: "#f5f5f5",
    borderRight: "1px solid #e5e7eb",
  },
  logo: { fontSize: 12, fontWeight: 800, letterSpacing: "-0.01em", marginBottom: 12 },
  nav: { display: "flex", flexDirection: "column", gap: 6, marginTop: 8 },
  item: { display: "block", padding: "12px 12px", borderRadius: 8, textDecoration: "none", transition: "background .15s" },
  userRow: { display: "flex", alignItems: "center", gap: 8, fontSize: 13, padding: "8px 10px", borderRadius: 999, background: "#eaeaea" },
  userIcon: { fontSize: 16 },
};
