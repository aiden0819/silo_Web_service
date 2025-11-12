// src/components/Gnb.tsx
import { NavLink } from "react-router-dom";
import { type CSSProperties } from "react";
import homeIcon from "../assets/images/gnb_image/home.png";
import withIcon from "../assets/images/gnb_image/with.png";
import aloneIcon from "../assets/images/gnb_image/alone.png";
import dashboardIcon from "../assets/images/gnb_image/dashboard.png";
import profileIcon from "../assets/images/gnb_image/profile.png";

export default function Gnb() {
  return (
    <aside style={S.wrap as CSSProperties}>
      <div>
        <div className="brand" style={S.logo}>
          실어시러
        </div>
        <nav style={S.nav as CSSProperties}>
          <Item to="/home" label="홈" icon={homeIcon} />
          <Item to="/together" label="같이하기" icon={withIcon} />
          <Item to="/solo" label="혼자하기" icon={aloneIcon} />
          <Item to="/dashboard" label="대시보드" icon={dashboardIcon} />
        </nav>
      </div>

      <NavLink to="/profile" style={{ textDecoration: "none", color: "inherit" }}>
        <div style={S.userRow}>
          <img src={profileIcon} alt="프로필" style={S.userImg} />
          <span>홍길동 님</span>
        </div>
      </NavLink>
    </aside>
  );
}

interface ItemProps {
  to: string;
  label: string;
  icon: string;
}

function Item({ to, label, icon }: ItemProps) {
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
      <span style={S.itemRow}>
        {icon && <img src={icon} alt="" style={S.icon} />}
        <span>{label}</span>
      </span>
    </NavLink>
  );
}

const S = {
  wrap: {
    width: 190,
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
  logo: {
    fontSize: 32,
    textAlign: "center",
    fontWeight: 800,
    letterSpacing: "-0.01em",
    marginBottom: 20,
  } as CSSProperties,
  nav: { display: "flex", flexDirection: "column", gap: 8, marginTop: 8 },
  item: {
    display: "block",
    padding: "10px 12px",
    borderRadius: 12,
    textDecoration: "none",
    transition: "background .15s",
  },
  itemRow: { display: "inline-flex", alignItems: "center", gap: 10 },
  icon: { width: 22, height: 22, objectFit: "contain" } as CSSProperties,
  userRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontWeight: 600,
    fontSize: 15,
    padding: "8px 10px",
    borderRadius: 999,
    background: "#eaeaea",
  },
  userImg: { width: 18, height: 18, objectFit: "contain" } as CSSProperties,
};
