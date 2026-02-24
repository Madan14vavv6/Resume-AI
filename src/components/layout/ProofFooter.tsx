"use client";

import { useState } from "react";

interface ProofItem {
  id: string;
  label: string;
  checked: boolean;
  proofInput?: string;
}

interface ProofFooterProps {
  items: ProofItem[];
  onProofChange?: (id: string, proof: string) => void;
}

export function ProofFooter({ items, onProofChange }: ProofFooterProps) {
  const [proofs, setProofs] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    items.forEach((item) => {
      initial[item.id] = item.proofInput || "";
    });
    return initial;
  });

  const handleProofChange = (id: string, value: string) => {
    setProofs((prev) => ({ ...prev, [id]: value }));
    onProofChange?.(id, value);
  };

  return (
    <div className="w-full border-t border-[#E5E4E1] bg-white py-4 lg:py-6 px-4 lg:px-6">
      <div className="mx-auto max-w-6xl">
        <h3 className="font-serif text-base lg:text-lg font-medium text-[#111111] mb-4">
          Proof of Completion
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-2 p-4 rounded-[6px] border border-[#E5E4E1] bg-[#F7F6F3]"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded border ${
                    item.checked
                      ? "bg-[#4A7C59] border-[#4A7C59]"
                      : "border-[#E5E4E1] bg-white"
                  }`}
                >
                  {item.checked && (
                    <svg
                      className="h-3 w-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
                <span
                  className={`text-sm font-medium ${
                    item.checked ? "text-[#111111]" : "text-[#6B6B6B]"
                  }`}
                >
                  {item.label}
                </span>
              </div>
              <input
                type="text"
                placeholder="Add proof (URL or note)..."
                value={proofs[item.id]}
                onChange={(e) => handleProofChange(item.id, e.target.value)}
                className="mt-1 w-full rounded-[4px] border border-[#E5E4E1] bg-white px-3 py-2 text-sm text-[#111111] placeholder:text-[#6B6B6B] focus:border-[#8B0000] focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
