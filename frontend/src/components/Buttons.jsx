export function PrimaryButton({ children, style, ...props }) {
  return (
    <button
      {...props}
      style={{
        height: 48,
        padding: "0 22px",
        borderRadius: 10,
        border: "1px solid var(--brand-orange)",
        background: "var(--brand-orange)",
        color: "#fff",
        fontWeight: 800,
        cursor: "pointer",
        boxShadow: "0 6px 0 rgba(0,0,0,.18)",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, style, ...props }) {
  return (
    <button
      {...props}
      style={{
        height: 48,
        padding: "0 22px",
        borderRadius: 10,
        border: "2px solid var(--brand-orange)",
        background: "#fff",
        color: "var(--brand-orange)",
        fontWeight: 800,
        cursor: "pointer",
        ...style,
      }}
    >
      {children}
    </button>
  );
}


