"use client";

import { TextareaHTMLAttributes, forwardRef } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={`flex min-h-[120px] w-full rounded-[6px] border border-[#E5E4E1] bg-white px-4 py-3 text-base text-[#111111] placeholder:text-[#6B6B6B] transition-all duration-[180ms] ease-in-out focus:border-[#8B0000] focus:outline-none focus:ring-1 focus:ring-[#8B0000] disabled:cursor-not-allowed disabled:opacity-50 resize-y ${className}`}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
