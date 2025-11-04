// src/components/Layout.jsx
import Gnb from "./Gnb";
import { useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const hideGnb = pathname === "/" || pathname === "/login" || pathname.startsWith("/signup") || pathname === "/diagnosis";

  // gnb 숨기기
  if (hideGnb) {
    return (
      <div style={styles.pageCol}>
        <main style={styles.main}>{children}</main>
        <Footer />
      </div>
    );
  }

  return (
    <div style={styles.shell}>
      <Gnb />
      <div style={styles.pageCol}>
        <main style={styles.main}>{children}</main>
        <Footer />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerInner}>
        <span>© {new Date().getFullYear()} Aphasia Therapy Platform</span>
        <nav style={styles.footerNav}>
          <a href="#" style={styles.footerLink}>이용약관</a>
          <a href="#" style={styles.footerLink}>개인정보처리방침</a>
          <a href="#" style={styles.footerLink}>고객센터</a>
        </nav>
      </div>
    </footer>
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
    display: "grid",
    gridTemplateRows: "1fr auto", // Main / Footer
  },
  main: { width: "100%", padding: "28px 20px 48px" },
  footer: { borderTop: "1px solid #eee", background: "#fafafa" },
  footerInner: {
    maxWidth: 1120, margin: "0 auto", padding: "12px 20px",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    fontSize: 12, color: "#6b7280",
  },
  footerNav: { display: "flex", gap: 12 },
  footerLink: { color: "#6b7280" },
};
