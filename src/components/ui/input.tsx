"use client";

import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`flex h-11 w-full rounded-[6px] border border-[#E5E4E1] bg-white px-4 py-2 text-base text-[#111111] placeholder:text-[#6B6B6B] transition-all duration-[180ms] ease-in-out focus:border-[#8B0000] focus:outline-none focus:ring-1 focus:ring-[#8B0000] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
