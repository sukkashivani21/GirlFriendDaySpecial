import type { ReactNode } from "react";

export function NextButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <div className="mt-10 flex justify-center pb-6">
      <button
        type="button"
        onClick={onClick}
        className="rounded-full bg-primary px-9 py-4 text-lg font-bold text-primary-foreground shadow-[0_16px_30px_-16px_rgba(120,60,190,0.8)] transition-transform active:scale-95"
      >
        {children}
      </button>
    </div>
  );
}

export function Flowers({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 70" className={`h-14 w-16 ${className}`} aria-hidden="true">
      <path d="M26 66V34M52 66V38" stroke="var(--primary-soft)" strokeWidth="3" fill="none" />
      <path d="M26 50l-12-6M52 52l12-6" stroke="var(--primary-soft)" strokeWidth="3" fill="none" />
      <g fill="var(--primary)">
        <circle cx="26" cy="20" r="9" />
        <circle cx="15" cy="28" r="9" />
        <circle cx="37" cy="28" r="9" />
        <circle cx="26" cy="34" r="9" />
      </g>
      <g fill="var(--pink)">
        <circle cx="54" cy="24" r="9" />
        <circle cx="43" cy="32" r="9" />
        <circle cx="65" cy="32" r="9" />
        <circle cx="54" cy="38" r="9" />
      </g>
      <circle cx="26" cy="27" r="4" fill="var(--pink-soft)" />
      <circle cx="54" cy="31" r="4" fill="var(--primary-soft)" />
    </svg>
  );
}
