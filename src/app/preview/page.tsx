"use client";

import { useState, useMemo } from "react";
import { NavBar } from "@/components/layout/NavBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useResumeStore } from "@/lib/resumeStore";
import { useTemplateStore } from "@/lib/templateStore";
import { calculateATSScoreV2 } from "@/lib/atsScoreV2";
import { TemplatePicker } from "@/components/resume/TemplatePicker";
import { ResumeTemplate } from "@/components/resume/ResumeTemplates";
import { CircularScore } from "@/components/resume/CircularScore";

export default function PreviewPage() {
  const { data } = useResumeStore();
  const { template, colorTheme } = useTemplateStore();
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Calculate ATS Score
  const atsResult = useMemo(() => calculateATSScoreV2(data), [data]);

  // Generate plain text resume
  const plainTextResume = useMemo(() => {
    const lines: string[] = [];
    
    if (data.personalInfo.name) {
      lines.push(data.personalInfo.name);
      lines.push("");
    }
    
    const contacts: string[] = [];
    if (data.personalInfo.email) contacts.push(data.personalInfo.email);
    if (data.personalInfo.phone) contacts.push(data.personalInfo.phone);
    if (data.personalInfo.location) contacts.push(data.personalInfo.location);
    if (data.links.github) contacts.push(data.links.github);
    if (data.links.linkedin) contacts.push(data.links.linkedin);
    if (contacts.length > 0) {
      lines.push(contacts.join(" | "));
      lines.push("");
    }
    
    if (data.summary) {
      lines.push("SUMMARY");
      lines.push("-".repeat(40));
      lines.push(data.summary);
      lines.push("");
    }
    
    if (data.experience.length > 0) {
      lines.push("EXPERIENCE");
      lines.push("-".repeat(40));
      data.experience.forEach((exp) => {
        lines.push(`${exp.title} | ${exp.company}${exp.location ? ", " + exp.location : ""}`);
        lines.push(`${exp.startDate} — ${exp.endDate || "Present"}`);
        if (exp.description) lines.push(exp.description);
        lines.push("");
      });
    }
    
    if (data.education.length > 0) {
      lines.push("EDUCATION");
      lines.push("-".repeat(40));
      data.education.forEach((edu) => {
        lines.push(`${edu.school}${edu.location ? ", " + edu.location : ""}`);
        lines.push(`${edu.degree}${edu.field ? " in " + edu.field : ""}`);
        lines.push(`${edu.startDate} — ${edu.endDate}`);
        lines.push("");
      });
    }
    
    if (data.projects.length > 0) {
      lines.push("PROJECTS");
      lines.push("-".repeat(40));
      data.projects.forEach((proj) => {
        lines.push(proj.name);
        if (proj.description) lines.push(proj.description);
        if (proj.techStack.length > 0) lines.push(`Tech: ${proj.techStack.join(", ")}`);
        if (proj.liveUrl) lines.push(`Live: ${proj.liveUrl}`);
        if (proj.githubUrl) lines.push(`GitHub: ${proj.githubUrl}`);
        lines.push("");
      });
    }
    
    if (data.skills.length > 0) {
      lines.push("SKILLS");
      lines.push("-".repeat(40));
      lines.push(data.skills.join(", "));
    }
    
    return lines.join("\n");
  }, [data]);

  // Check for validation warnings
  const validationWarnings = useMemo(() => {
    const warnings: string[] = [];
    if (!data.personalInfo.name) warnings.push("Name is missing");
    if (data.experience.length === 0 && data.projects.length === 0) {
      warnings.push("Add at least one project or experience");
    }
    return warnings;
  }, [data]);

  const handlePrint = () => {
    window.print();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(plainTextResume);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F3]">
      <NavBar />

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-[#111111] text-white px-6 py-3 rounded-[6px] shadow-lg">
          PDF export ready! Check your downloads.
        </div>
      )}

      {/* Controls - Hidden in print */}
      <div className="print:hidden">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Template & Color Picker */}
            <Card>
              <CardContent className="p-4">
                <TemplatePicker />
              </CardContent>
            </Card>

            {/* ATS Score */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-6">
                  <CircularScore 
                    score={atsResult.score} 
                    label={atsResult.label} 
                    color={atsResult.color}
                    size={100}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#111111] mb-2">ATS Readiness</p>
                    {atsResult.suggestions.length > 0 ? (
                      <ul className="space-y-1">
                        {atsResult.suggestions.slice(0, 3).map((suggestion, i) => (
                          <li key={i} className="text-xs text-[#6B6B6B] flex items-start gap-1">
                            <span className="text-[#8B0000]">•</span>
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-[#4A7C59]">Great job! Your resume is ATS-ready.</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Export Controls */}
            <Card>
              <CardContent className="p-4">
                {/* Validation Warnings */}
                {validationWarnings.length > 0 && (
                  <div className="mb-4 p-3 bg-[#F7F6F3] border border-[#E5E4E1] rounded-[6px]">
                    <p className="text-sm text-[#6B6B6B]">Your resume may look incomplete:</p>
                    <ul className="mt-1 text-sm text-[#8B0000]">
                      {validationWarnings.map((warning, i) => (
                        <li key={i}>• {warning}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <Button onClick={handlePrint}>
                    Print / Save as PDF
                  </Button>
                  <Button variant="secondary" onClick={handleCopyText}>
                    {copied ? "Copied!" : "Copy Resume as Text"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Resume Preview - Always visible */}
      <main className="flex-1 pb-8 print:pb-0 print:block">
        <div className="max-w-3xl mx-auto px-4 lg:px-6 print:px-0 print:w-full print:max-w-none">
          <div className="bg-white shadow-sm print:shadow-none overflow-hidden print:overflow-visible">
            <div className="p-12 md:p-16 print:p-0">
              {/* Debug info - hidden in print */}
              <div className="print:hidden text-xs text-gray-400 mb-4">
                Debug: Name=&quot;{data.personalInfo.name}&quot; | 
                Exp={data.experience.length} | 
                Edu={data.education.length} | 
                Proj={data.projects.length}
              </div>
              
              <ResumeTemplate data={data} template={template} colorTheme={colorTheme} />
              
              {/* Empty State - Hidden in print */}
              {!data.personalInfo.name &&
                !data.summary &&
                data.experience.length === 0 &&
                data.education.length === 0 &&
                data.skills.length === 0 && (
                  <div className="text-center py-20 print:hidden">
                    <p className="text-black/50">
                      Your resume is empty. Go to the Builder to add your information.
                    </p>
                  </div>
                )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
