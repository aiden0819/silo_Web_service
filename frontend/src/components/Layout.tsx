// src/components/Layout.tsx
import { type ReactNode } from "react";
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
    pathname.startsWith("/video-call") ||
    pathname.startsWith("/single_plan/practice");

  // gnb 숨기기
  if (hideGnb) {
    return (
      <div className="min-h-screen">
        <main className="w-full">{children}</main>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen flex bg-[#F9F9F9] text-[#111]">
      <Gnb />
      <div className="w-full min-h-screen">
        <main className="w-full">{children}</main>
      </div>
    </div>
  );
}
