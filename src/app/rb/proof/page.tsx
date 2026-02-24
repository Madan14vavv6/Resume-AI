"use client";

import { useState } from "react";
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

export default function ProofPage() {
  const router = useRouter();
  const { steps: stepData, lovableLink, githubLink, deployLink, setLovableLink, setGithubLink, setDeployLink } = useBuildStore();
  const [copied, setCopied] = useState(false);

  const completedSteps = Object.values(stepData).filter((s) => s.completed).length;
  const allCompleted = completedSteps === 8;

  const handleCopySubmission = async () => {
    const submission = {
      project: "AI Resume Builder",
      stepsCompleted: completedSteps,
      lovableLink,
      githubLink,
      deployLink,
      stepDetails: stepData,
    };

    try {
      await navigator.clipboard.writeText(JSON.stringify(submission, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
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
        status={allCompleted ? "shipped" : "in-progress"}
      />

      <ContextHeader
        headline="Project Proof & Submission"
        subtext="Review your progress and submit your completed project."
      />

      <main className="flex-1 p-6">
        <div className="mx-auto max-w-4xl space-y-8">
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
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        ) : (
                          step.number
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-[#111111]">
                          Step {step.number}
                        </span>
                        <span className="text-xs text-[#6B6B6B]">{step.name}</span>
                      </div>
                      {isCompleted && (
                        <Badge variant="success" className="ml-auto text-xs">
                          Done
                        </Badge>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-6 border-t border-[#E5E4E1]">
                <div className="flex items-center justify-between">
                  <span className="text-[#6B6B6B]">
                    {completedSteps} of 8 steps completed
                  </span>
                  <div className="w-48 h-2 bg-[#E5E4E1] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#8B0000] transition-all duration-300"
                      style={{ width: `${(completedSteps / 8) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submission Links */}
          <Card>
            <CardHeader>
              <CardTitle>Project Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-2">
                  Lovable Project Link
                </label>
                <Input
                  placeholder="https://lovable.dev/projects/..."
                  value={lovableLink}
                  onChange={(e) => setLovableLink(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-2">
                  GitHub Repository Link
                </label>
                <Input
                  placeholder="https://github.com/..."
                  value={githubLink}
                  onChange={(e) => setGithubLink(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-2">
                  Deployed Application Link
                </label>
                <Input
                  placeholder="https://..."
                  value={deployLink}
                  onChange={(e) => setDeployLink(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Final Submission */}
          <Card>
            <CardHeader>
              <CardTitle>Final Submission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#6B6B6B] mb-4">
                Copy your complete submission data to share with your mentor or
                submit for review.
              </p>
              <Button
                onClick={handleCopySubmission}
                disabled={!allCompleted}
                className="w-full"
              >
                {copied ? "Copied!" : allCompleted ? "Copy Final Submission" : `Complete All Steps (${completedSteps}/8)`}
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
