import { StepTemplate } from "../StepTemplate";

export default function ArchitectureStep() {
  return (
    <StepTemplate
      stepNumber={3}
      headline="System Architecture"
      subtext="Design the high-level technical architecture of your application."
      explanation="Define the overall system design including frontend, backend, database, and AI integration. Choose your tech stack and explain the architectural decisions."
      lovablePrompt={`Create a system architecture diagram and explanation for an AI Resume Builder.

Requirements:
1. High-level architecture diagram showing:
   - Frontend (Next.js/React)
   - Backend API
   - Database
   - AI/LLM integration
   - File storage
   - Authentication service
2. Tech stack table with rationale
3. Data flow description
4. Key architectural decisions explained

Style:
- Clean diagram using simple shapes and lines
- Professional color scheme: #F7F6F3 background, #8B0000 accent
- Clear labels and annotations
- Serif headings, sans-serif body

Deliverable:
An architecture overview page that developers can understand and implement.`}
    />
  );
}
