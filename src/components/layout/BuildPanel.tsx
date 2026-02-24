"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface BuildPanelProps {
  stepExplanation: string;
  lovablePrompt: string;
  onItWorked?: () => void;
  onError?: () => void;
  onAddScreenshot?: () => void;
}

export function BuildPanel({
  stepExplanation,
  lovablePrompt,
  onItWorked,
  onError,
  onAddScreenshot,
}: BuildPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(lovablePrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleBuildInLovable = () => {
    window.open("https://lovable.dev", "_blank");
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Build Instructions</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 flex-1">
        {/* Step Explanation */}
        <div>
          <p className="text-sm text-[#6B6B6B] leading-relaxed">
            {stepExplanation}
          </p>
        </div>

        {/* Copy This Into Lovable */}
        <div className="flex flex-col gap-3">
          <label className="text-sm font-medium text-[#111111]">
            Copy This Into Lovable
          </label>
          <Textarea
            value={lovablePrompt}
            readOnly
            className="min-h-[200px] font-mono text-sm bg-[#F7F6F3]"
          />
          <Button
            variant="secondary"
            onClick={handleCopy}
            className="w-full"
          >
            {copied ? "Copied!" : "Copy Prompt"}
          </Button>
        </div>

        {/* Build in Lovable */}
        <Button onClick={handleBuildInLovable} className="w-full">
          Build in Lovable
        </Button>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#E5E4E1]">
          <div className="grid grid-cols-2 gap-3">
            <Button variant="secondary" onClick={onItWorked}>
              It Worked
            </Button>
            <Button variant="secondary" onClick={onError}>
              Error
            </Button>
          </div>
          <Button variant="ghost" onClick={onAddScreenshot} className="w-full">
            Add Screenshot
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
