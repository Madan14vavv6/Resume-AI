"use client";

import { ReactNode } from "react";
import { TopBar } from "./TopBar";
import { ContextHeader } from "./ContextHeader";
import { ProofFooter } from "./ProofFooter";
import { BuildPanel } from "./BuildPanel";

interface BuildLayoutProps {
  children: ReactNode;
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: "not-started" | "in-progress" | "shipped";
  headline: string;
  subtext: string;
  stepExplanation: string;
  lovablePrompt: string;
  proofItems: Array<{
    id: string;
    label: string;
    checked: boolean;
    proofInput?: string;
  }>;
  onItWorked?: () => void;
  onError?: () => void;
  onAddScreenshot?: () => void;
  onProofChange?: (id: string, proof: string) => void;
}

export function BuildLayout({
  children,
  projectName,
  currentStep,
  totalSteps,
  status,
  headline,
  subtext,
  stepExplanation,
  lovablePrompt,
  proofItems,
  onItWorked,
  onError,
  onAddScreenshot,
  onProofChange,
}: BuildLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F3]">
      {/* Top Bar */}
      <TopBar
        projectName={projectName}
        currentStep={currentStep}
        totalSteps={totalSteps}
        status={status}
      />

      {/* Context Header */}
      <ContextHeader headline={headline} subtext={subtext} />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Primary Workspace (full width on mobile, 70% on desktop) */}
        <main className="w-full lg:w-[70%] p-4 lg:p-6 overflow-auto">
          <div className="h-full">{children}</div>
        </main>

        {/* Secondary Build Panel (full width on mobile, 30% on desktop) */}
        <aside className="w-full lg:w-[30%] border-t lg:border-t-0 lg:border-l border-[#E5E4E1] bg-white p-4 lg:p-6 overflow-auto">
          <BuildPanel
            stepExplanation={stepExplanation}
            lovablePrompt={lovablePrompt}
            onItWorked={onItWorked}
            onError={onError}
            onAddScreenshot={onAddScreenshot}
          />
        </aside>
      </div>

      {/* Proof Footer */}
      <ProofFooter items={proofItems} onProofChange={onProofChange} />
    </div>
  );
}
