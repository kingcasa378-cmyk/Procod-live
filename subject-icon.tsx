import React from "react";

export interface SubjectIconProps {
  subject?: string;
  className?: string;
}

export function SubjectIcon({ subject = "Chemistry", className = "" }: SubjectIconProps) {
  const normalized = subject.toLowerCase();

  const symbol = normalized.includes("chem")
    ? "🧪"
    : normalized.includes("math")
      ? "📐"
      : normalized.includes("phys")
        ? "⚛️"
        : normalized.includes("bio")
          ? "🧬"
          : "📘";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center select-none ${className}`}
    >
      {symbol}
    </span>
  );
}

export default SubjectIcon;
