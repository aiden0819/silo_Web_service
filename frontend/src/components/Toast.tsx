import { useEffect, useState } from "react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
  duration?: number;
}

export default function Toast({
  message,
  type = "success",
  onClose,
  duration = 2000,
}: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // duration - 300ms 후에 페이드아웃 시작
    const fadeOutTimer = setTimeout(() => {
      setIsVisible(false);
    }, duration - 300);

    // duration 후에 완전히 제거
    const closeTimer = setTimeout(() => {
      onClose();
    }, duration);

    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(closeTimer);
    };
  }, [duration, onClose]);

  const bgColor = {
    success: "bg-green-500",
    error: "bg-red-500",
    info: "bg-blue-500",
  }[type];

  const emoji = {
    success: "🎉",
    error: "❌",
    info: "ℹ️",
  }[type];

  return (
    <div
      className={`fixed bottom-15 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ease-out ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`${bgColor} text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 text-center`}
      >
        <span className="text-2xl">{emoji}</span>
        <span className="text-lg font-bold">{message}</span>
      </div>
    </div>
  );
}
