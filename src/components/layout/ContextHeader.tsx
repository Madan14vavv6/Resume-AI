"use client";

interface ContextHeaderProps {
  headline: string;
  subtext: string;
}

export function ContextHeader({ headline, subtext }: ContextHeaderProps) {
  return (
    <div className="w-full border-b border-[#E5E4E1] bg-white py-6 lg:py-10 px-4 lg:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serif text-2xl lg:text-3xl font-medium text-[#111111] tracking-tight">
          {headline}
        </h1>
        <p className="mt-2 lg:mt-3 text-base lg:text-lg text-[#6B6B6B] max-w-[720px]">
          {subtext}
        </p>
      </div>
    </div>
  );
}
