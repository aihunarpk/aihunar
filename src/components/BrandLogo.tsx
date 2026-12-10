import React from "react";

interface BrandLogoProps {
  className?: string;
}

/** Geometric AI Hunar icon mark matching the navy brand gradient. */
export function BrandLogo({ className = "h-9 w-9" }: BrandLogoProps) {
  return (
    <div
      className={`gradient-brand relative inline-flex shrink-0 items-center justify-center rounded-xl text-white shadow-sm ring-1 ring-white/25 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className="h-[62%] w-[62%]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9 24V8h7.2c3.8 0 6.3 2.1 6.3 5.4 0 3.3-2.5 5.4-6.3 5.4H13v5.2H9Z"
          fill="currentColor"
        />
        <path
          d="M23.5 5.5 24.4 8l2.5.9-2.5.9-.9 2.5-.9-2.5-2.5-.9 2.5-.9.9-2.5Z"
          fill="#ffffff"
          fillOpacity="0.95"
        />
      </svg>
    </div>
  );
}
