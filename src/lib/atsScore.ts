import { ResumeData } from "./resumeStore";

export interface ATSScoreResult {
  score: number;
  breakdown: {
    summaryScore: number;
    projectsScore: number;
    experienceScore: number;
    skillsScore: number;
    linksScore: number;
    metricsScore: number;
    educationScore: number;
  };
  suggestions: string[];
}

export function calculateATSScore(data: ResumeData): ATSScoreResult {
  const breakdown = {
    summaryScore: 0,
    projectsScore: 0,
    experienceScore: 0,
    skillsScore: 0,
    linksScore: 0,
    metricsScore: 0,
    educationScore: 0,
  };

  const suggestions: string[] = [];

  // 1. Summary length check (40-120 words = +15)
  const wordCount = data.summary.trim().split(/\s+/).filter(w => w.length > 0).length;
  if (wordCount >= 40 && wordCount <= 120) {
    breakdown.summaryScore = 15;
  } else {
    if (wordCount < 40) {
      suggestions.push("Write a stronger summary (40–120 words).");
    } else if (wordCount > 120) {
      suggestions.push("Shorten your summary to 40–120 words.");
    }
  }

  // 2. Projects check (at least 2 = +10)
  if (data.projects.length >= 2) {
    breakdown.projectsScore = 10;
  } else {
    const needed = 2 - data.projects.length;
    suggestions.push(`Add at least ${needed} more project${needed > 1 ? 's' : ''}.`);
  }

  // 3. Experience check (at least 1 = +10)
  if (data.experience.length >= 1) {
    breakdown.experienceScore = 10;
  } else {
    suggestions.push("Add at least 1 work experience entry.");
  }

  // 4. Skills check (at least 8 = +10)
  if (data.skills.length >= 8) {
    breakdown.skillsScore = 10;
  } else {
    const needed = 8 - data.skills.length;
    suggestions.push(`Add ${needed} more skill${needed > 1 ? 's' : ''} (target 8+).`);
  }

  // 5. Links check (GitHub or LinkedIn = +10)
  if (data.links.github.trim() || data.links.linkedin.trim()) {
    breakdown.linksScore = 10;
  } else {
    suggestions.push("Add your GitHub or LinkedIn profile link.");
  }

  // 6. Metrics check (numbers in experience/project bullets = +15)
  const hasMetrics = checkForMetrics(data);
  if (hasMetrics) {
    breakdown.metricsScore = 15;
  } else {
    suggestions.push("Add measurable impact (numbers like %, X, k) in your bullets.");
  }

  // 7. Education check (complete fields = +10)
  const hasCompleteEducation = data.education.some(
    (edu) =>
      edu.school.trim() &&
      edu.degree.trim() &&
      edu.field.trim() &&
      edu.startDate.trim() &&
      edu.endDate.trim()
  );
  if (hasCompleteEducation) {
    breakdown.educationScore = 10;
  } else {
    suggestions.push("Complete your education section with all fields.");
  }

  // Calculate total score (cap at 100)
  const totalScore = Math.min(
    100,
    Object.values(breakdown).reduce((sum, score) => sum + score, 0)
  );

  // Limit suggestions to 3 max (prioritize by importance)
  const priorityOrder = [
    "Add at least 1 work experience entry.",
    "Write a stronger summary (40–120 words).",
    "Add measurable impact (numbers like %, X, k) in your bullets.",
    "Add at least",
    "Add your GitHub or LinkedIn profile link.",
    "Add",
    "Complete your education section with all fields.",
    "Shorten your summary to 40–120 words.",
  ];

  const sortedSuggestions = suggestions.sort((a, b) => {
    const aIndex = priorityOrder.findIndex((p) => a.includes(p) || a.startsWith(p));
    const bIndex = priorityOrder.findIndex((p) => b.includes(p) || b.startsWith(p));
    return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
  });

  return {
    score: totalScore,
    breakdown,
    suggestions: sortedSuggestions.slice(0, 3),
  };
}

function checkForMetrics(data: ResumeData): boolean {
  // Check for numbers, percentages, multipliers (X, x), or large numbers (k, K, m, M)
  const metricPattern = /\d+%?|\d+\.\d+|\b[Xx]\d+\b|\d+[kKmM]\b/;

  // Check experience descriptions
  for (const exp of data.experience) {
    if (metricPattern.test(exp.description)) {
      return true;
    }
  }

  // Check project descriptions
  for (const proj of data.projects) {
    if (metricPattern.test(proj.description)) {
      return true;
    }
  }

  return false;
}

export function getScoreLabel(score: number): string {
  if (score >= 90) return "Excellent";
  if (score >= 75) return "Good";
  if (score >= 60) return "Fair";
  if (score >= 40) return "Needs Work";
  return "Getting Started";
}

export function getScoreColor(score: number): string {
  if (score >= 90) return "#4A7C59"; // Success green
  if (score >= 75) return "#4A7C59";
  if (score >= 60) return "#B8860B"; // Warning amber
  if (score >= 40) return "#B8860B";
  return "#8B0000"; // Deep red
}
