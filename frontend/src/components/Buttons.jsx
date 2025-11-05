export function MainButton({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`h-12 px-[22px] rounded-[10px] bg-[#FF9500] text-[#FDFBF6] font-extrabold cursor-pointer shadow-[0_8px_0_#e76b3f] hover:shadow-[0_3px_0_#e76b3f] hover:translate-y-[5px] transition-all ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, className = "", style, ...props }) {
  return (
    <button
      {...props}
      className={`h-12 px-[22px] rounded-[10px] border-2 border-[#FF9500] bg-[#FDFBF6] text-[#FF9500] font-extrabold cursor-pointer shadow-[0_8px_0_#e76b3f] hover:shadow-[0_3px_0_#e76b3f] hover:translate-y-[5px] transition-all ${className}`}
    >
      {children}
    </button>
  );
}
