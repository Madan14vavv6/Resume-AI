"use client";

import { HTMLAttributes, forwardRef } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "outline";
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className = "", variant = "default", ...props }, ref) => {
    const variants = {
      default: "bg-[#8B0000] text-white border-transparent",
      success: "bg-[#4A7C59] text-white border-transparent",
      warning: "bg-[#B8860B] text-white border-transparent",
      outline: "bg-transparent text-[#6B6B6B] border-[#E5E4E1]",
    };

    return (
      <span
        ref={ref}
        className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${variants[variant]} ${className}`}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
