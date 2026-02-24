"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  location: string;
}

export interface Experience {
  id: string;
  company: string;
  title: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
  };
  summary: string;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: string[];
  links: {
    github: string;
    linkedin: string;
  };
}

export const sampleData: ResumeData = {
  personalInfo: {
    name: "Alexandra Chen",
    email: "alex.chen@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
  },
  summary:
    "Product-driven software engineer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and mentoring junior developers. Led teams to ship products used by millions.",
  education: [
    {
      id: "1",
      school: "Stanford University",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2015",
      endDate: "2019",
      location: "Stanford, CA",
    },
  ],
  experience: [
    {
      id: "1",
      company: "TechCorp Inc.",
      title: "Senior Software Engineer",
      startDate: "2021",
      endDate: "Present",
      location: "San Francisco, CA",
      description:
        "Lead a team of 5 engineers building the core platform. Architected microservices handling 10M+ daily requests. Reduced latency by 40% through caching strategies.",
    },
    {
      id: "2",
      company: "StartupXYZ",
      title: "Software Engineer",
      startDate: "2019",
      endDate: "2021",
      location: "Palo Alto, CA",
      description:
        "Built the customer dashboard from scratch using React and Node.js. Implemented real-time analytics features. Grew user base from 1K to 50K.",
    },
  ],
  projects: [
    {
      id: "1",
      name: "OpenSource Dashboard",
      description:
        "A real-time analytics dashboard for open source projects. Built with Next.js, Prisma, and PostgreSQL.",
      techStack: ["Next.js", "Prisma", "PostgreSQL", "TypeScript"],
      liveUrl: "",
      githubUrl: "github.com/alexchen/dashboard",
    },
  ],
  skills: [
    "TypeScript",
    "React",
    "Node.js",
    "Python",
    "PostgreSQL",
    "AWS",
    "GraphQL",
    "Docker",
  ],
  links: {
    github: "github.com/alexchen",
    linkedin: "linkedin.com/in/alexchen",
  },
};

const initialData: ResumeData = {
  personalInfo: {
    name: "",
    email: "",
    phone: "",
    location: "",
  },
  summary: "",
  education: [],
  experience: [],
  projects: [],
  skills: [],
  links: {
    github: "",
    linkedin: "",
  },
};

interface ResumeStore {
  data: ResumeData;
  setPersonalInfo: (info: Partial<ResumeData["personalInfo"]>) => void;
  setSummary: (summary: string) => void;
  addEducation: (education: Omit<Education, "id">) => void;
  updateEducation: (id: string, education: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addExperience: (experience: Omit<Experience, "id">) => void;
  updateExperience: (id: string, experience: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  addProject: (project: Omit<Project, "id">) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  removeProject: (id: string) => void;
  setSkills: (skills: string[]) => void;
  setLinks: (links: Partial<ResumeData["links"]>) => void;
  loadSampleData: () => void;
  resetData: () => void;
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      data: initialData,

      setPersonalInfo: (info) =>
        set((state) => ({
          data: {
            ...state.data,
            personalInfo: { ...state.data.personalInfo, ...info },
          },
        })),

      setSummary: (summary) =>
        set((state) => ({ data: { ...state.data, summary } })),

      addEducation: (education) =>
        set((state) => ({
          data: {
            ...state.data,
            education: [
              ...state.data.education,
              { ...education, id: crypto.randomUUID() },
            ],
          },
        })),

      updateEducation: (id, education) =>
        set((state) => ({
          data: {
            ...state.data,
            education: state.data.education.map((e) =>
              e.id === id ? { ...e, ...education } : e
            ),
          },
        })),

      removeEducation: (id) =>
        set((state) => ({
          data: {
            ...state.data,
            education: state.data.education.filter((e) => e.id !== id),
          },
        })),

      addExperience: (experience) =>
        set((state) => ({
          data: {
            ...state.data,
            experience: [
              ...state.data.experience,
              { ...experience, id: crypto.randomUUID() },
            ],
          },
        })),

      updateExperience: (id, experience) =>
        set((state) => ({
          data: {
            ...state.data,
            experience: state.data.experience.map((e) =>
              e.id === id ? { ...e, ...experience } : e
            ),
          },
        })),

      removeExperience: (id) =>
        set((state) => ({
          data: {
            ...state.data,
            experience: state.data.experience.filter((e) => e.id !== id),
          },
        })),

      addProject: (project) =>
        set((state) => ({
          data: {
            ...state.data,
            projects: [
              ...state.data.projects,
              { ...project, id: crypto.randomUUID() },
            ],
          },
        })),

      updateProject: (id, project) =>
        set((state) => ({
          data: {
            ...state.data,
            projects: state.data.projects.map((p) =>
              p.id === id ? { ...p, ...project } : p
            ),
          },
        })),

      removeProject: (id) =>
        set((state) => ({
          data: {
            ...state.data,
            projects: state.data.projects.filter((p) => p.id !== id),
          },
        })),

      setSkills: (skills) => set((state) => ({ data: { ...state.data, skills } })),

      setLinks: (links) =>
        set((state) => ({
          data: { ...state.data, links: { ...state.data.links, ...links } },
        })),

      loadSampleData: () => set({ data: sampleData }),

      resetData: () => set({ data: initialData }),
    }),
    {
      name: "resumeBuilderData",
    }
  )
);
