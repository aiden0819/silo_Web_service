// src/components/Layout.tsx
import { type ReactNode, type CSSProperties } from "react";
import Gnb from "./Gnb";
import { useLocation } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();
  const hideGnb =
    pathname === "/" ||
    pathname === "/login" ||
    pathname.startsWith("/signup") ||
    pathname === "/diagnosis" ||
    pathname === "/lesson" ||
    pathname === "/meeting/call" ||
    pathname === "/video-call";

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

const styles: Record<string, CSSProperties> = {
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
  main: { width: "100%" },
};
