// src/components/Layout.jsx
import Gnb from "./Gnb";
import { useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const hideGnb =
    pathname === "/" ||
    pathname === "/login" ||
    pathname.startsWith("/signup") ||
    pathname === "/diagnosis";

  // gnb 숨기기
  if (hideGnb) {
    return (
      <div style={styles.pageCol}>
        <main style={styles.main}>{children}</main>
      </div>
    );
  }

  return (
    <div style={styles.shell}>
      <Gnb />
      <div style={styles.pageCol}>
        <main style={styles.main}>{children}</main>
      </div>
    </div>
  );
}

const styles = {
  shell: {
    minHeight: "100vh",
    display: "grid",
    gridTemplateColumns: "220px 1fr",
    background: "#fff",
    color: "#111",
  },
  pageCol: {
    minHeight: "100vh",
  },
  main: { width: "100%", padding: "28px 20px 48px" },
};
