"use client";

import { useState, useMemo } from "react";
import { NavBar } from "@/components/layout/NavBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useResumeStore, Project } from "@/lib/resumeStore";
import { calculateATSScore, getScoreLabel, getScoreColor } from "@/lib/atsScore";

// Action verbs for bullet guidance
const actionVerbs = [
  "Built", "Developed", "Designed", "Implemented", "Led", "Improved", "Created",
  "Optimized", "Automated", "Managed", "Spearheaded", "Architected", "Engineered",
  "Launched", "Delivered", "Increased", "Reduced", "Streamlined", "Collaborated",
  "Mentored", "Directed", "Coordinated", "Executed", "Achieved", "Generated",
  "Resolved", "Transformed", "Integrated", "Deployed", "Tested", "Analyzed"
];

// Check bullet guidance
function getBulletGuidance(text: string): string[] {
  const guidance: string[] = [];
  if (!text || text.trim().length < 5) return guidance;

  const firstWord = text.trim().split(/\s+/)[0];
  const hasActionVerb = actionVerbs.some(verb =>
    firstWord.toLowerCase() === verb.toLowerCase()
  );

  if (!hasActionVerb) {
    guidance.push("Start with a strong action verb.");
  }

  const hasNumbers = /\d+%?|\d+\.\d+|\b[Xx]\d+\b|\d+[kKmM]\b/.test(text);
  if (!hasNumbers) {
    guidance.push("Add measurable impact (numbers).");
  }

  return guidance;
}

// Project Entry Component
function ProjectEntry({
  proj,
  index,
  updateProject,
  removeProject,
}: {
  proj: Project;
  index: number;
  updateProject: (id: string, project: Partial<Project>) => void;
  removeProject: (id: string) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [newTech, setNewTech] = useState("");
  const charCount = proj.description.length;
  const maxChars = 200;

  const handleAddTech = () => {
    if (newTech.trim() && !proj.techStack.includes(newTech.trim())) {
      updateProject(proj.id, { techStack: [...proj.techStack, newTech.trim()] });
      setNewTech("");
    }
  };

  const handleRemoveTech = (tech: string) => {
    updateProject(proj.id, { techStack: proj.techStack.filter((t) => t !== tech) });
  };

  return (
    <div className="border border-[#E5E4E1] rounded-[6px] overflow-hidden">
      {/* Header - Always visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 bg-[#F7F6F3] hover:bg-[#EFEEEB] transition-colors"
      >
        <span className="font-medium text-[#111111]">
          {proj.name || `Project ${index + 1}`}
        </span>
        <span className="text-[#6B6B6B] text-sm">
          {isExpanded ? "Collapse" : "Expand"}
        </span>
      </button>

      {/* Content - Collapsible */}
      {isExpanded && (
        <div className="p-4 space-y-3">
          <Input
            placeholder="Project Title"
            value={proj.name}
            onChange={(e) => updateProject(proj.id, { name: e.target.value })}
          />

          {/* Description with character counter */}
          <div>
            <Textarea
              placeholder="Project description..."
              value={proj.description}
              onChange={(e) => {
                if (e.target.value.length <= maxChars) {
                  updateProject(proj.id, { description: e.target.value });
                }
              }}
              className="min-h-[80px]"
            />
            <div className="flex justify-between mt-1">
              {getBulletGuidance(proj.description).length > 0 && (
                <div className="text-xs text-[#8B0000] space-y-1">
                  {getBulletGuidance(proj.description).map((guidance, idx) => (
                    <p key={idx}>• {guidance}</p>
                  ))}
                </div>
              )}
              <span className={`text-xs ml-auto ${charCount >= maxChars ? "text-[#8B0000]" : "text-[#6B6B6B]"}`}>
                {charCount}/{maxChars}
              </span>
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <label className="text-sm text-[#6B6B6B] mb-2 block">Tech Stack</label>
            <div className="flex gap-2 mb-2">
              <Input
                placeholder="Add technology..."
                value={newTech}
                onChange={(e) => setNewTech(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddTech()}
              />
              <Button variant="secondary" size="sm" onClick={handleAddTech}>
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {proj.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-[#F7F6F3] border border-[#E5E4E1] rounded text-xs"
                >
                  {tech}
                  <button
                    onClick={() => handleRemoveTech(tech)}
                    className="text-[#6B6B6B] hover:text-[#8B0000]"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* URLs */}
          <Input
            placeholder="Live URL (optional)"
            value={proj.liveUrl}
            onChange={(e) => updateProject(proj.id, { liveUrl: e.target.value })}
          />
          <Input
            placeholder="GitHub URL (optional)"
            value={proj.githubUrl}
            onChange={(e) => updateProject(proj.id, { githubUrl: e.target.value })}
          />

          <Button
            variant="ghost"
            size="sm"
            onClick={() => removeProject(proj.id)}
            className="text-[#8B0000]"
          >
            Delete Project
          </Button>
        </div>
      )}
    </div>
  );
}

export default function BuilderPage() {
  const {
    data,
    setPersonalInfo,
    setSummary,
    addEducation,
    updateEducation,
    removeEducation,
    addExperience,
    updateExperience,
    removeExperience,
    addProject,
    updateProject,
    removeProject,
    setSkills,
    setLinks,
    loadSampleData,
  } = useResumeStore();

  const [newSkill, setNewSkill] = useState("");

  // Calculate ATS Score
  const atsResult = useMemo(() => calculateATSScore(data), [data]);

  // Generate improvement suggestions
  const improvementSuggestions = useMemo(() => {
    const suggestions: string[] = [];

    if (data.projects.length < 2) {
      suggestions.push("Add more projects (target 2+).");
    }

    const hasMetrics = data.experience.some(exp =>
      /\d+%?|\d+\.\d+|\b[Xx]\d+\b|\d+[kKmM]\b/.test(exp.description)
    ) || data.projects.some(proj =>
      /\d+%?|\d+\.\d+|\b[Xx]\d+\b|\d+[kKmM]\b/.test(proj.description)
    );

    if (!hasMetrics) {
      suggestions.push("Add measurable impact with numbers in your bullets.");
    }

    const wordCount = data.summary.trim().split(/\s+/).filter(w => w.length > 0).length;
    if (wordCount < 40) {
      suggestions.push("Expand your summary to 40–120 words.");
    }

    if (data.skills.length < 8) {
      suggestions.push(`Add more skills (target 8+, currently ${data.skills.length}).`);
    }

    if (data.experience.length === 0) {
      suggestions.push("Add work experience or internship details.");
    }

    return suggestions.slice(0, 3);
  }, [data]);

  const handleAddSkill = () => {
    if (newSkill.trim() && !data.skills.includes(newSkill.trim())) {
      setSkills([...data.skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSkills(data.skills.filter((s) => s !== skill));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F3]">
      <NavBar />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-serif text-2xl lg:text-3xl font-medium text-[#111111]">
                Resume Builder
              </h1>
              <p className="mt-1 text-[#6B6B6B]">
                Fill in your details to build your resume
              </p>
            </div>
            <Button variant="secondary" onClick={loadSampleData}>
              Load Sample Data
            </Button>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Form */}
            <div className="space-y-6">
              {/* Personal Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Full Name"
                    value={data.personalInfo.name}
                    onChange={(e) => setPersonalInfo({ name: e.target.value })}
                  />
                  <Input
                    placeholder="Email"
                    type="email"
                    value={data.personalInfo.email}
                    onChange={(e) => setPersonalInfo({ email: e.target.value })}
                  />
                  <Input
                    placeholder="Phone"
                    value={data.personalInfo.phone}
                    onChange={(e) => setPersonalInfo({ phone: e.target.value })}
                  />
                  <Input
                    placeholder="Location"
                    value={data.personalInfo.location}
                    onChange={(e) => setPersonalInfo({ location: e.target.value })}
                  />
                </CardContent>
              </Card>

              {/* Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Professional Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Write a brief summary of your professional background..."
                    value={data.summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="min-h-[120px]"
                  />
                </CardContent>
              </Card>

              {/* Education */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Education ({data.education.length})</CardTitle>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      addEducation({
                        school: "",
                        degree: "",
                        field: "",
                        startDate: "",
                        endDate: "",
                        location: "",
                      })
                    }
                  >
                    Add Education
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {data.education.map((edu) => (
                    <div key={edu.id} className="p-4 border border-[#E5E4E1] rounded-[6px] space-y-3">
                      <Input
                        placeholder="School/University"
                        value={edu.school}
                        onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <Input
                          placeholder="Degree"
                          value={edu.degree}
                          onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                        />
                        <Input
                          placeholder="Field of Study"
                          value={edu.field}
                          onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <Input
                          placeholder="Start Year"
                          value={edu.startDate}
                          onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                        />
                        <Input
                          placeholder="End Year"
                          value={edu.endDate}
                          onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                        />
                      </div>
                      <Input
                        placeholder="Location"
                        value={edu.location}
                        onChange={(e) => updateEducation(edu.id, { location: e.target.value })}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeEducation(edu.id)}
                        className="text-[#8B0000]"
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Experience */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Experience ({data.experience.length})</CardTitle>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      addExperience({
                        company: "",
                        title: "",
                        startDate: "",
                        endDate: "",
                        location: "",
                        description: "",
                      })
                    }
                  >
                    Add Experience
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {data.experience.map((exp) => (
                    <div key={exp.id} className="p-4 border border-[#E5E4E1] rounded-[6px] space-y-3">
                      <Input
                        placeholder="Company"
                        value={exp.company}
                        onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                      />
                      <Input
                        placeholder="Job Title"
                        value={exp.title}
                        onChange={(e) => updateExperience(exp.id, { title: e.target.value })}
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <Input
                          placeholder="Start Date"
                          value={exp.startDate}
                          onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                        />
                        <Input
                          placeholder="End Date"
                          value={exp.endDate}
                          onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                        />
                      </div>
                      <Input
                        placeholder="Location"
                        value={exp.location}
                        onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                      />
                      <Textarea
                        placeholder="Job description..."
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                      />
                      {getBulletGuidance(exp.description).length > 0 && (
                        <div className="text-xs text-[#8B0000] space-y-1">
                          {getBulletGuidance(exp.description).map((guidance, idx) => (
                            <p key={idx}>• {guidance}</p>
                          ))}
                        </div>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeExperience(exp.id)}
                        className="text-[#8B0000]"
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Projects */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Projects ({data.projects.length})</CardTitle>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      addProject({ name: "", description: "", techStack: [], liveUrl: "", githubUrl: "" })
                    }
                  >
                    Add Project
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {data.projects.map((proj, index) => (
                    <ProjectEntry
                      key={proj.id}
                      proj={proj}
                      index={index}
                      updateProject={updateProject}
                      removeProject={removeProject}
                    />
                  ))}
                </CardContent>
              </Card>

              {/* Skills */}
              <Card>
                <CardHeader>
                  <CardTitle>Technical Skills ({data.skills.length})</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a skill..."
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddSkill()}
                    />
                    <Button variant="secondary" onClick={handleAddSkill}>
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {data.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-[#F7F6F3] border border-[#E5E4E1] rounded-full text-sm"
                      >
                        {skill}
                        <button
                          onClick={() => handleRemoveSkill(skill)}
                          className="text-[#6B6B6B] hover:text-[#8B0000]"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Links */}
              <Card>
                <CardHeader>
                  <CardTitle>Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="GitHub URL"
                    value={data.links.github}
                    onChange={(e) => setLinks({ github: e.target.value })}
                  />
                  <Input
                    placeholder="LinkedIn URL"
                    value={data.links.linkedin}
                    onChange={(e) => setLinks({ linkedin: e.target.value })}
                  />
                </CardContent>
              </Card>
            </div>

            {/* Right: ATS Score + Live Preview */}
            <div className="lg:sticky lg:top-24 h-fit space-y-6">
              {/* ATS Score Card */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>ATS Readiness Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center border-4"
                      style={{
                        borderColor: getScoreColor(atsResult.score),
                        backgroundColor: `${getScoreColor(atsResult.score)}15`,
                      }}
                    >
                      <span
                        className="text-2xl font-serif font-medium"
                        style={{ color: getScoreColor(atsResult.score) }}
                      >
                        {atsResult.score}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B6B6B]">Score</p>
                      <p className="font-medium" style={{ color: getScoreColor(atsResult.score) }}>
                        {getScoreLabel(atsResult.score)}
                      </p>
                    </div>
                  </div>

                  <div className="w-full h-2 bg-[#E5E4E1] rounded-full overflow-hidden mb-4">
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${atsResult.score}%`,
                        backgroundColor: getScoreColor(atsResult.score),
                      }}
                    />
                  </div>

                  {atsResult.suggestions.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[#111111]">Suggestions</p>
                      <ul className="space-y-1">
                        {atsResult.suggestions.map((suggestion, index) => (
                          <li key={index} className="text-sm text-[#6B6B6B] flex items-start gap-2">
                            <span className="text-[#8B0000] mt-0.5">•</span>
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {atsResult.suggestions.length === 0 && (
                    <p className="text-sm text-[#4A7C59]">Great job! Your resume looks ATS-ready.</p>
                  )}

                  {improvementSuggestions.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-[#E5E4E1]">
                      <p className="text-sm font-medium text-[#111111] mb-2">Top 3 Improvements</p>
                      <ul className="space-y-1">
                        {improvementSuggestions.map((suggestion, index) => (
                          <li key={index} className="text-sm text-[#6B6B6B] flex items-start gap-2">
                            <span className="text-[#8B0000] mt-0.5">•</span>
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Live Preview Card */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Live Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-white border border-[#E5E4E1] rounded-[6px] p-8 min-h-[600px]">
                    {/* Resume Preview */}
                    <div className="space-y-6">
                      {/* Header */}
                      <div className="text-center border-b border-[#E5E4E1] pb-6">
                        <h2 className="font-serif text-2xl font-medium text-[#111111]">
                          {data.personalInfo.name || "Your Name"}
                        </h2>
                        <div className="mt-2 text-sm text-[#6B6B6B] space-x-4">
                          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
                          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
                          {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
                        </div>
                        {(data.links.github || data.links.linkedin) && (
                          <div className="mt-2 text-sm text-[#6B6B6B] space-x-4">
                            {data.links.github && <span>{data.links.github}</span>}
                            {data.links.linkedin && <span>{data.links.linkedin}</span>}
                          </div>
                        )}
                      </div>

                      {/* Summary */}
                      {data.summary && (
                        <div>
                          <h3 className="font-serif text-sm font-medium text-[#111111] uppercase tracking-wide border-b border-[#E5E4E1] pb-1 mb-3">
                            Summary
                          </h3>
                          <p className="text-sm text-[#6B6B6B] leading-relaxed">{data.summary}</p>
                        </div>
                      )}

                      {/* Experience */}
                      {data.experience.length > 0 && (
                        <div>
                          <h3 className="font-serif text-sm font-medium text-[#111111] uppercase tracking-wide border-b border-[#E5E4E1] pb-1 mb-3">
                            Experience
                          </h3>
                          <div className="space-y-4">
                            {data.experience.map((exp) => (
                              <div key={exp.id}>
                                <div className="flex justify-between items-baseline">
                                  <h4 className="font-medium text-[#111111]">{exp.title || "Job Title"}</h4>
                                  <span className="text-sm text-[#6B6B6B]">{exp.startDate} - {exp.endDate}</span>
                                </div>
                                <div className="text-sm text-[#6B6B6B]">{exp.company}{exp.location && `, ${exp.location}`}</div>
                                {exp.description && <p className="mt-1 text-sm text-[#6B6B6B]">{exp.description}</p>}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Education */}
                      {data.education.length > 0 && (
                        <div>
                          <h3 className="font-serif text-sm font-medium text-[#111111] uppercase tracking-wide border-b border-[#E5E4E1] pb-1 mb-3">
                            Education
                          </h3>
                          <div className="space-y-3">
                            {data.education.map((edu) => (
                              <div key={edu.id}>
                                <div className="flex justify-between items-baseline">
                                  <h4 className="font-medium text-[#111111]">{edu.school || "School"}</h4>
                                  <span className="text-sm text-[#6B6B6B]">{edu.startDate} - {edu.endDate}</span>
                                </div>
                                <div className="text-sm text-[#6B6B6B]">{edu.degree}{edu.field && ` in ${edu.field}`}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Projects */}
                      {data.projects.length > 0 && (
                        <div>
                          <h3 className="font-serif text-sm font-medium text-[#111111] uppercase tracking-wide border-b border-[#E5E4E1] pb-1 mb-3">
                            Projects
                          </h3>
                          <div className="space-y-4">
                            {data.projects.map((proj) => (
                              <div key={proj.id} className="p-4 border border-[#E5E4E1] rounded-[6px]">
                                <h4 className="font-medium text-[#111111]">{proj.name || "Project Name"}</h4>
                                {proj.description && <p className="text-sm text-[#6B6B6B] mt-1">{proj.description}</p>}
                                {proj.techStack.length > 0 && (
                                  <div className="flex flex-wrap gap-1 mt-2">
                                    {proj.techStack.map((tech) => (
                                      <span key={tech} className="px-2 py-0.5 bg-[#F7F6F3] border border-[#E5E4E1] rounded text-xs text-[#6B6B6B]">
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                )}
                                {(proj.liveUrl || proj.githubUrl) && (
                                  <div className="flex gap-3 mt-2 text-sm text-[#6B6B6B]">
                                    {proj.liveUrl && <span>Live: {proj.liveUrl}</span>}
                                    {proj.githubUrl && <span>GitHub: {proj.githubUrl}</span>}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Skills */}
                      {data.skills.length > 0 && (
                        <div>
                          <h3 className="font-serif text-sm font-medium text-[#111111] uppercase tracking-wide border-b border-[#E5E4E1] pb-1 mb-3">
                            Skills
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {data.skills.map((skill) => (
                              <span key={skill} className="px-3 py-1 bg-[#F7F6F3] border border-[#E5E4E1] rounded-full text-sm text-[#6B6B6B]">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Empty State */}
                      {!data.personalInfo.name && !data.summary && data.experience.length === 0 && data.education.length === 0 && data.skills.length === 0 && (
                        <div className="text-center py-16 text-[#6B6B6B]">
                          <p>Your resume preview will appear here</p>
                          <p className="text-sm mt-2">Start filling in your details or load sample data</p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
