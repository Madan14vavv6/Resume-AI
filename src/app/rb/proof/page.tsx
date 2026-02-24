"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/layout/TopBar";
import { ContextHeader } from "@/components/layout/ContextHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useBuildStore } from "@/lib/buildStore";

const steps = [
  { number: 1, name: "Problem", route: "01-problem" },
  { number: 2, name: "Market", route: "02-market" },
  { number: 3, name: "Architecture", route: "03-architecture" },
  { number: 4, name: "HLD", route: "04-hld" },
  { number: 5, name: "LLD", route: "05-lld" },
  { number: 6, name: "Build", route: "06-build" },
  { number: 7, name: "Test", route: "07-test" },
  { number: 8, name: "Ship", route: "08-ship" },
];

// Test checklist items
const testChecklist = [
  { id: "storage", label: "All form sections save to localStorage" },
  { id: "preview", label: "Live preview updates in real-time" },
  { id: "template", label: "Template switching preserves data" },
  { id: "color", label: "Color theme persists after refresh" },
  { id: "score", label: "ATS score calculates correctly" },
  { id: "live", label: "Score updates live on edit" },
  { id: "export", label: "Export buttons work (copy/download)" },
  { id: "empty", label: "Empty states handled gracefully" },
  { id: "mobile", label: "Mobile responsive layout works" },
  { id: "errors", label: "No console errors on any page" },
];

// URL validation
const isValidUrl = (url: string) => {
  if (!url.trim()) return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export default function ProofPage() {
  const router = useRouter();
  const { 
    steps: stepData, 
    lovableLink, 
    githubLink, 
    deployLink, 
    setLovableLink, 
    setGithubLink, 
    setDeployLink,
    checklistCompleted,
    toggleChecklistItem,
    setShipped,
    isShipped,
  } = useBuildStore();
  const [copied, setCopied] = useState(false);

  const completedSteps = Object.values(stepData).filter((s) => s.completed).length;
  const allStepsCompleted = completedSteps === 8;
  const allChecklistCompleted = testChecklist.every(item => checklistCompleted[item.id]);
  const allLinksValid = isValidUrl(lovableLink) && isValidUrl(githubLink) && isValidUrl(deployLink);
  const canShip = allStepsCompleted && allChecklistCompleted && allLinksValid;

  const status = useMemo(() => {
    if (isShipped) return "shipped";
    if (canShip) return "in-progress";
    return "in-progress";
  }, [isShipped, canShip]);

  const handleCopySubmission = async () => {
    const submission = `------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${lovableLink}
GitHub Repository: ${githubLink}
Live Deployment: ${deployLink}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------`;

    try {
      await navigator.clipboard.writeText(submission);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleShip = () => {
    if (canShip) {
      setShipped(true);
    }
  };

  const handleStepClick = (route: string) => {
    router.push(`/rb/${route}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F3]">
      <TopBar
        projectName="AI Resume Builder"
        currentStep={0}
        totalSteps={8}
        status={status}
      />

      <ContextHeader
        headline="Project Proof & Submission"
        subtext="Review your progress and submit your completed project."
      />

      <main className="flex-1 p-6">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* Shipped Success Message */}
          {isShipped && (
            <div className="p-6 bg-[#F7F6F3] border border-[#4A7C59] rounded-[6px]">
              <p className="font-serif text-lg text-[#4A7C59] text-center">
                Project 3 Shipped Successfully.
              </p>
            </div>
          )}

          {/* Step Status Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Build Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {steps.map((step) => {
                  const isCompleted = stepData[step.number]?.completed || false;
                  return (
                    <button
                      key={step.number}
                      onClick={() => handleStepClick(step.route)}
                      className={`flex items-center gap-3 p-4 rounded-[6px] border text-left transition-all duration-[180ms] hover:border-[#8B0000] ${
                        isCompleted
                          ? "bg-[#F7F6F3] border-[#4A7C59]"
                          : "bg-white border-[#E5E4E1]"
                      }`}
                    >
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                          isCompleted
                            ? "bg-[#4A7C59] text-white"
                            : "bg-[#E5E4E1] text-[#6B6B6B]"
                        }`}
                      >
                        {isCompleted ? (
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          step.number
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-[#111111]">Step {step.number}</span>
                        <span className="text-xs text-[#6B6B6B]">{step.name}</span>
                      </div>
                      {isCompleted && (
                        <Badge variant="success" className="ml-auto text-xs">Done</Badge>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-6 border-t border-[#E5E4E1]">
                <div className="flex items-center justify-between">
                  <span className="text-[#6B6B6B]">{completedSteps} of 8 steps completed</span>
                  <div className="w-48 h-2 bg-[#E5E4E1] rounded-full overflow-hidden">
                    <div className="h-full bg-[#8B0000] transition-all duration-300" style={{ width: `${(completedSteps / 8) * 100}%` }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Test Checklist */}
          <Card>
            <CardHeader>
              <CardTitle>Test Checklist ({testChecklist.filter(i => checklistCompleted[i.id]).length}/10)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {testChecklist.map((item) => (
                  <label key={item.id} className="flex items-center gap-3 p-3 border border-[#E5E4E1] rounded-[6px] cursor-pointer hover:bg-[#F7F6F3] transition-colors">
                    <input
                      type="checkbox"
                      checked={checklistCompleted[item.id] || false}
                      onChange={() => toggleChecklistItem(item.id)}
                      className="w-5 h-5 rounded border-[#E5E4E1] text-[#8B0000] focus:ring-[#8B0000]"
                    />
                    <span className={`text-sm ${checklistCompleted[item.id] ? "text-[#4A7C59] line-through" : "text-[#111111]"}`}>
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Artifact Collection */}
          <Card>
            <CardHeader>
              <CardTitle>Artifact Collection {allLinksValid && <Badge variant="success" className="ml-2">Complete</Badge>}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-2">
                  Lovable Project Link {isValidUrl(lovableLink) ? <span className="text-[#4A7C59]">✓</span> : <span className="text-[#8B0000]">*</span>}
                </label>
                <Input
                  placeholder="https://lovable.dev/projects/..."
                  value={lovableLink}
                  onChange={(e) => setLovableLink(e.target.value)}
                  className={!isValidUrl(lovableLink) && lovableLink ? "border-[#8B0000]" : ""}
                />
                {!isValidUrl(lovableLink) && lovableLink && (
                  <p className="text-xs text-[#8B0000] mt-1">Please enter a valid URL</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-2">
                  GitHub Repository Link {isValidUrl(githubLink) ? <span className="text-[#4A7C59]">✓</span> : <span className="text-[#8B0000]">*</span>}
                </label>
                <Input
                  placeholder="https://github.com/..."
                  value={githubLink}
                  onChange={(e) => setGithubLink(e.target.value)}
                  className={!isValidUrl(githubLink) && githubLink ? "border-[#8B0000]" : ""}
                />
                {!isValidUrl(githubLink) && githubLink && (
                  <p className="text-xs text-[#8B0000] mt-1">Please enter a valid URL</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-2">
                  Deployed Application Link {isValidUrl(deployLink) ? <span className="text-[#4A7C59]">✓</span> : <span className="text-[#8B0000]">*</span>}
                </label>
                <Input
                  placeholder="https://..."
                  value={deployLink}
                  onChange={(e) => setDeployLink(e.target.value)}
                  className={!isValidUrl(deployLink) && deployLink ? "border-[#8B0000]" : ""}
                />
                {!isValidUrl(deployLink) && deployLink && (
                  <p className="text-xs text-[#8B0000] mt-1">Please enter a valid URL</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Final Submission */}
          <Card>
            <CardHeader>
              <CardTitle>Final Submission</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={handleCopySubmission}
                disabled={!allLinksValid}
                variant="secondary"
                className="w-full"
              >
                {copied ? "Copied!" : "Copy Final Submission"}
              </Button>

              {!isShipped ? (
                <Button
                  onClick={handleShip}
                  disabled={!canShip}
                  className="w-full"
                >
                  {!allStepsCompleted
                    ? `Complete All Steps (${completedSteps}/8)`
                    : !allChecklistCompleted
                    ? `Complete Test Checklist`
                    : !allLinksValid
                    ? "Provide All Links"
                    : "Ship Project"}
                </Button>
              ) : null}

              {/* Status breakdown */}
              <div className="pt-4 border-t border-[#E5E4E1] text-sm space-y-1">
                <div className="flex items-center gap-2">
                  <span className={allStepsCompleted ? "text-[#4A7C59]" : "text-[#8B0000]"}>
                    {allStepsCompleted ? "✓" : "○"} All 8 steps completed
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={allChecklistCompleted ? "text-[#4A7C59]" : "text-[#8B0000]"}>
                    {allChecklistCompleted ? "✓" : "○"} All 10 checklist items passed
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={allLinksValid ? "text-[#4A7C59]" : "text-[#8B0000]"}>
                    {allLinksValid ? "✓" : "○"} All 3 proof links provided
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
