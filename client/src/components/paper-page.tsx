import { type ReactNode } from "react";

interface PaperPageProps {
  children: ReactNode;
  className?: string;
}

export function PaperPage({ children, className = "" }: PaperPageProps) {
  return (
    <div className={`paper-texture paper-shadow rounded-sm relative ${className}`}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
      {children}
    </div>
  );
}

export function Flourish({ className = "" }: { className?: string }) {
  return (
    <div className={`flourish-divider select-none ${className}`}>
      <span className="text-sm font-serif tracking-widest opacity-60">*</span>
    </div>
  );
}

export function FloralCorner({ position }: { position: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const positionClasses = {
    "top-left": "top-3 left-3",
    "top-right": "top-3 right-3 -scale-x-100",
    "bottom-left": "bottom-3 left-3 -scale-y-100",
    "bottom-right": "bottom-3 right-3 -scale-x-100 -scale-y-100",
  };

  return (
    <svg
      className={`absolute ${positionClasses[position]} w-8 h-8 text-foreground/[0.08]`}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
    >
      <path d="M2 38 C2 20 8 8 38 2" />
      <path d="M6 38 C6 24 12 14 32 6" />
      <path d="M2 38 C10 36 16 30 18 22" />
      <circle cx="18" cy="18" r="1.5" fill="currentColor" opacity="0.5" />
    </svg>
  );
}
