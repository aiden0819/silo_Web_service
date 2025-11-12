// src/components/PageHeader.tsx
import { type ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string | ReactNode;
  className?: string;
}

export default function PageHeader({
  title,
  description,
  className = "",
}: PageHeaderProps) {
  return (
    <div className={className}>
      <h1 className="text-[28px] font-extrabold mb-1 text-[#0a0a0a]">
        {title}
      </h1>
      {description && (
        <p className="text-[15px] text-gray-500 leading-relaxed">
          {description}
        </p>
      )}
      <hr className="border-gray-200 my-4" />
    </div>
  );
}
