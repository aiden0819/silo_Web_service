export function PrimaryButton({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`h-12 px-[22px] rounded-[10px] border border-[var(--brand-orange)] bg-[var(--brand-orange)] text-white font-extrabold cursor-pointer shadow-[0_6px_0_rgba(0,0,0,.18)] ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, className = "", style, ...props }) {
  return (
    <button
      {...props}
      className={`h-12 px-[22px] rounded-[10px] border-2 border-[var(--brand-orange)] bg-white text-[var(--brand-orange)] font-extrabold cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}
