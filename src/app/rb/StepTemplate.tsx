"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BuildLayout } from "@/components/layout/BuildLayout";
import { useBuildStore } from "@/lib/buildStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface StepTemplateProps {
  stepNumber: number;
  headline: string;
  subtext: string;
  explanation: string;
  lovablePrompt: string;
  children?: React.ReactNode;
}

export function StepTemplate({
  stepNumber,
  headline,
  subtext,
  explanation,
  lovablePrompt,
  children,
}: StepTemplateProps) {
  const router = useRouter();
  const {
    currentStep,
    steps,
    completeStep,
    canAccessStep,
    setStepProof,
  } = useBuildStore();

  const stepData = steps[stepNumber];
  const isCompleted = stepData?.completed || false;
  const canProceed = stepNumber < 8 && canAccessStep(stepNumber + 1);

  // Redirect if user can't access this step
  useEffect(() => {
    if (!canAccessStep(stepNumber)) {
      router.push("/rb/01-problem");
    }
  }, [stepNumber, canAccessStep, router]);

  const handleItWorked = () => {
    completeStep(stepNumber);
  };

  const handleNext = () => {
    if (canProceed) {
      const nextStep = stepNumber + 1;
      const nextRoute = nextStep.toString().padStart(2, "0");
      const routeNames = [
        "problem",
        "market",
        "architecture",
        "hld",
        "lld",
        "build",
        "test",
        "ship",
      ];
      router.push(`/rb/${nextRoute}-${routeNames[nextStep - 1]}`);
    }
  };

  const handlePrev = () => {
    if (stepNumber > 1) {
      const prevStep = stepNumber - 1;
      const prevRoute = prevStep.toString().padStart(2, "0");
      const routeNames = [
        "problem",
        "market",
        "architecture",
        "hld",
        "lld",
        "build",
        "test",
        "ship",
      ];
      router.push(`/rb/${prevRoute}-${routeNames[prevStep - 1]}`);
    }
  };

  const proofItems = [
    { id: "ui", label: "UI Built", checked: isCompleted, proofInput: stepData?.proofInputs?.ui },
    { id: "logic", label: "Logic Working", checked: isCompleted, proofInput: stepData?.proofInputs?.logic },
    { id: "test", label: "Test Passed", checked: isCompleted, proofInput: stepData?.proofInputs?.test },
    { id: "deploy", label: "Deployed", checked: isCompleted, proofInput: stepData?.proofInputs?.deploy },
  ];

  const handleProofChange = (id: string, value: string) => {
    setStepProof(stepNumber, id, value);
  };

  return (
    <BuildLayout
      projectName="AI Resume Builder"
      currentStep={stepNumber}
      totalSteps={8}
      status={isCompleted ? "shipped" : "in-progress"}
      headline={headline}
      subtext={subtext}
      stepExplanation={explanation}
      lovablePrompt={lovablePrompt}
      proofItems={proofItems}
      onItWorked={handleItWorked}
      onProofChange={handleProofChange}
    >
      <div className="flex flex-col h-full gap-6">
        {/* Main Content Area */}
        <Card className="flex-1">
          <CardContent className="p-6">
            {children || (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <div className="w-16 h-16 rounded-full bg-[#F7F6F3] flex items-center justify-center mb-4">
                  <span className="text-2xl font-serif text-[#8B0000]">
                    {stepNumber}
                  </span>
                </div>
                <h2 className="font-serif text-2xl text-[#111111] mb-2">
                  Step {stepNumber}: {headline}
                </h2>
                <p className="text-[#6B6B6B] max-w-md">
                  Follow the instructions in the build panel to complete this step.
                  Click "It Worked" when you're done.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E5E4E1]">
          <Button
            variant="secondary"
            onClick={handlePrev}
            disabled={stepNumber === 1}
          >
            Previous
          </Button>

          <div className="flex items-center gap-4">
            {!isCompleted && (
              <p className="text-sm text-[#6B6B6B]">
                Complete this step to continue
              </p>
            )}
            <Button
              onClick={handleNext}
              disabled={!canProceed}
            >
              Next Step
            </Button>
          </div>
        </div>
      </div>
    </BuildLayout>
  );
}
