import {
  type ButtonHTMLAttributes,
  type ReactNode,
  type CSSProperties,
} from "react";

interface MainButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
}

export function MainButton({
  children,
  className = "",
  ...props
}: MainButtonProps) {
  return (
    <button
      {...props}
      className={`h-12 px-[22px] rounded-[10px] bg-[#FF9500] text-[#FDFBF6] font-extrabold cursor-pointer shadow-[0_8px_0_#e76b3f] hover:shadow-[0_3px_0_#e76b3f] hover:translate-y-[5px] transition-all ${className}`}
    >
      {children}
    </button>
  );
}

interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function SecondaryButton({
  children,
  className = "",
  style,
  disabled,
  ...props
}: SecondaryButtonProps) {
  const baseClasses = "h-12 px-[22px] rounded-[10px] border-2 border-[#FF9500] bg-[#FDFBF6] text-[#FF9500] font-extrabold shadow-[0_8px_0_#e76b3f]";
  const activeClasses = "cursor-pointer hover:shadow-[0_3px_0_#e76b3f] hover:translate-y-[5px] transition-all";
  const disabledClasses = "cursor-not-allowed opacity-40";
  
  return (
    <button
      {...props}
      disabled={disabled}
      className={`${baseClasses} ${disabled ? disabledClasses : activeClasses} ${className}`}
    >
      {children}
    </button>
  );
}

interface SubButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function SubButton({
  children,
  className = "",
  style,
  ...props
}: SubButtonProps) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center h-12 px-[22px] rounded-[10px] border-2 border-[#FF9500] bg-[#FDFBF6] text-[#FF9500] font-extrabold cursor-pointer shadow-[0_8px_0_#e76b3f] hover:shadow-[0_3px_0_#e76b3f] hover:translate-y-[5px] transition-all ${className}`}
      style={style}
    >
      {children}
    </button>
  );
}
