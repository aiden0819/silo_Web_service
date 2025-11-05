import { type ReactNode, type CSSProperties } from "react";

interface PageShellProps {
  children: ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  return (
    <section
      style={{ maxWidth: 1120, margin: "0 auto", padding: "16px 16px 32px" }}
    >
      {children}
    </section>
  );
}

interface RowProps {
  columns?: string;
  gap?: number;
  children: ReactNode;
  style?: CSSProperties;
}

export function Row({ columns = "1fr", gap = 16, children, style }: RowProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: columns,
        gap,
        marginBottom: 16,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

interface CardProps {
  height?: number;
  children?: ReactNode;
  style?: CSSProperties;
}

export function Card({ height = 160, children, style }: CardProps) {
  return (
    <div
      style={{
        minHeight: height,
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        background: "#fff",
        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
        padding: 12,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

interface PairEqualProps {
  leftHeight?: number;
  rightHeight?: number;
  gap?: number;
  style?: CSSProperties;
}

// Two equal-width cards that fill the available row width
export function PairEqual({
  leftHeight = 240,
  rightHeight = 240,
  gap = 16,
  style,
}: PairEqualProps) {
  return (
    <Row columns="1fr 1fr" gap={gap} style={style}>
      <Card height={leftHeight} />
      <Card height={rightHeight} />
    </Row>
  );
}

// Top meta bar layout (left long pill, right small pills) - layout only
export function MetaBar() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        marginBottom: 12,
      }}
    >
      <div style={P.pillLong} />
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={P.pillSmall} />
        <div style={P.pillSmall} />
        <div style={P.pillSmall} />
      </div>
    </div>
  );
}

const P = {
  pillLong: {
    flex: 1,
    height: 40,
    border: "1px solid #e5e7eb",
    borderRadius: 999,
    background: "#fff",
    boxShadow: "0 1px 1px rgba(0,0,0,.04)",
  },
  pillSmall: {
    width: 120,
    height: 40,
    border: "1px solid #e5e7eb",
    borderRadius: 999,
    background: "#fff",
    boxShadow: "0 1px 1px rgba(0,0,0,.04)",
  },
};
