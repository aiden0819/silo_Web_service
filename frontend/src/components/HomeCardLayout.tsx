import { type ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  return (
    <section className="max-w-[1120px] mx-auto px-4 pt-4 pb-8">
      {children}
    </section>
  );
}

interface RowProps {
  columns?: string;
  gap?: number;
  children: ReactNode;
  className?: string;
}

export function Row({
  columns = "1fr",
  gap = 16,
  children,
  className,
}: RowProps) {
  const gridCols =
    columns === "1fr 1fr"
      ? "grid-cols-2"
      : columns === "1fr 1fr 1fr"
      ? "grid-cols-3"
      : "grid-cols-1";
  return (
    <div className={`grid ${gridCols} mb-4 ${className ?? ""}`} style={{ gap }}>
      {children}
    </div>
  );
}

interface CardProps {
  height?: number;
  children?: ReactNode;
  className?: string;
}

export function Card({ height = 160, children, className }: CardProps) {
  return (
    <div className={`border border-gray-200 rounded-xl bg-white shadow-sm p-3 ${className ?? ""}`} style={{ minHeight: height }}>
      {children}
    </div>
  );
}

interface PairEqualProps {
  leftHeight?: number;
  rightHeight?: number;
  gap?: number;
  className?: string;
}

// Two equal-width cards that fill the available row width
export function PairEqual({
  leftHeight = 240,
  rightHeight = 240,
  gap = 16,
  className,
}: PairEqualProps) {
  return (
    <Row columns="1fr 1fr" gap={gap} className={className}>
      <Card height={leftHeight} />
      <Card height={rightHeight} />
    </Row>
  );
}

// Top meta bar layout (left long pill, right small pills) - layout only
export function MetaBar() {
  return (
    <div className="flex items-center gap-4 mb-3">
      <div className="flex-1 h-10 border border-gray-200 rounded-full bg-white shadow-sm" />
      <div className="flex items-center gap-2.5">
        <div className="w-[120px] h-10 border border-gray-200 rounded-full bg-white shadow-sm" />
        <div className="w-[120px] h-10 border border-gray-200 rounded-full bg-white shadow-sm" />
        <div className="w-[120px] h-10 border border-gray-200 rounded-full bg-white shadow-sm" />
      </div>
    </div>
  );
}
