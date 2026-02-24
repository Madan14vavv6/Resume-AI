"use client";

import { Badge } from "@/components/ui/badge";

interface TopBarProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: "not-started" | "in-progress" | "shipped";
}

export function TopBar({ projectName, currentStep, totalSteps, status }: TopBarProps) {
  const statusConfig = {
    "not-started": { label: "Not Started", variant: "outline" as const },
    "in-progress": { label: "In Progress", variant: "warning" as const },
    "shipped": { label: "Shipped", variant: "success" as const },
  };

  const { label, variant } = statusConfig[status];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5E4E1] bg-[#F7F6F3]">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        {/* Left: Project Name */}
        <div className="flex items-center min-w-0">
          <span className="font-serif text-base lg:text-lg font-medium text-[#111111] truncate">
            {projectName}
          </span>
        </div>

        {/* Center: Progress Indicator */}
        <div className="flex items-center gap-1 lg:gap-2 px-2">
          <span className="hidden sm:inline text-sm text-[#6B6B6B]">Project</span>
          <span className="hidden sm:inline text-sm text-[#6B6B6B]">—</span>
          <span className="text-sm font-medium text-[#111111]">
            Step {currentStep} of {totalSteps}
          </span>
        </div>

        {/* Right: Status Badge */}
        <div className="flex items-center">
          <Badge variant={variant} className="text-xs lg:text-sm whitespace-nowrap">
            {label}
          </Badge>
        </div>
      </div>
    </header>
  );
}
