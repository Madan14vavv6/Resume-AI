"use client";

import { ResumeData } from "./resumeStore";

export interface ATSScoreV2Result {
  score: number;
  maxScore: number;
  label: string;
  color: string;
  breakdown: {
    name: number;
    email: number;
    phone: number;
    linkedin: number;
    github: number;
    summary: number;
    summaryVerbs: number;
    experience: number;
    education: number;
    skills: number;
    projects: number;
  };
  suggestions: string[];
}

const actionVerbs = [
  "built", "led", "designed", "improved", "created", "developed",
  "implemented", "managed", "spearheaded", "architected", "engineered",
  "launched", "delivered", "increased", "reduced", "streamlined",
  "collaborated", "mentored", "directed", "coordinated", "executed",
  "achieved", "generated", "resolved", "transformed", "integrated",
  "deployed", "tested", "analyzed", "optimized", "automated"
];

export function calculateATSScoreV2(data: ResumeData): ATSScoreV2Result {
  const breakdown = {
    name: 0,
    email: 0,
    phone: 0,
    linkedin: 0,
    github: 0,
    summary: 0,
    summaryVerbs: 0,
    experience: 0,
    education: 0,
    skills: 0,
    projects: 0,
  };

  const suggestions: string[] = [];

  // Name: +10
  if (data.personalInfo.name.trim()) {
    breakdown.name = 10;
  } else {
    suggestions.push("Add your name (+10 points)");
  }

  // Email: +10
  if (data.personalInfo.email.trim()) {
    breakdown.email = 10;
  } else {
    suggestions.push("Add your email (+10 points)");
  }

  // Phone: +5
  if (data.personalInfo.phone.trim()) {
    breakdown.phone = 5;
  } else {
    suggestions.push("Add your phone number (+5 points)");
  }

  // LinkedIn: +5
  if (data.links.linkedin.trim()) {
    breakdown.linkedin = 5;
  } else {
    suggestions.push("Add LinkedIn profile (+5 points)");
  }

  // GitHub: +5
  if (data.links.github.trim()) {
    breakdown.github = 5;
  } else {
    suggestions.push("Add GitHub profile (+5 points)");
  }

  // Summary > 50 chars: +10
  const summaryLength = data.summary.trim().length;
  if (summaryLength > 50) {
    breakdown.summary = 10;
  } else {
    suggestions.push("Add a professional summary (+10 points)");
  }

  // Summary contains action verbs: +10
  const summaryLower = data.summary.toLowerCase();
  const hasActionVerb = actionVerbs.some(verb => summaryLower.includes(verb));
  if (hasActionVerb) {
    breakdown.summaryVerbs = 10;
  } else if (summaryLength > 50) {
    suggestions.push("Use action verbs in summary (+10 points)");
  }

  // At least 1 experience with bullets: +15
  const hasExperienceWithBullets = data.experience.some(
    exp => exp.title.trim() && exp.company.trim() && exp.description.trim()
  );
  if (hasExperienceWithBullets) {
    breakdown.experience = 15;
  } else {
    suggestions.push("Add work experience (+15 points)");
  }

  // At least 1 education: +10
  if (data.education.length > 0 && data.education.some(edu => edu.school.trim())) {
    breakdown.education = 10;
  } else {
    suggestions.push("Add education (+10 points)");
  }

  // At least 5 skills: +10
  if (data.skills.length >= 5) {
    breakdown.skills = 10;
  } else {
    suggestions.push(`Add more skills (${5 - data.skills.length} more for +10 points)`);
  }

  // At least 1 project: +10
  if (data.projects.length > 0 && data.projects.some(proj => proj.name.trim())) {
    breakdown.projects = 10;
  } else {
    suggestions.push("Add a project (+10 points)");
  }

  const score = Object.values(breakdown).reduce((sum, val) => sum + val, 0);
  const maxScore = 100;

  // Determine label and color
  let label: string;
  let color: string;

  if (score <= 40) {
    label = "Needs Work";
    color = "#dc2626"; // Red
  } else if (score <= 70) {
    label = "Getting There";
    color = "#d97706"; // Amber
  } else {
    label = "Strong Resume";
    color = "#16a34a"; // Green
  }

  return {
    score,
    maxScore,
    label,
    color,
    breakdown,
    suggestions: suggestions.slice(0, 5),
  };
}

export function getScoreColor(score: number): string {
  if (score <= 40) return "#dc2626";
  if (score <= 70) return "#d97706";
  return "#16a34a";
}

export function getScoreLabel(score: number): string {
  if (score <= 40) return "Needs Work";
  if (score <= 70) return "Getting There";
  return "Strong Resume";
}
