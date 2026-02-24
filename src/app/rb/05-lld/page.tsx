import { StepTemplate } from "../StepTemplate";

export default function LLDStep() {
  return (
    <StepTemplate
      stepNumber={5}
      headline="Low-Level Design"
      subtext="Define the detailed UI components, API contracts, and data models."
      explanation="Design the detailed implementation including component hierarchy, API endpoints, database schema, and state management approach."
      lovablePrompt={`Create a low-level design specification for an AI Resume Builder.

Requirements:
1. Component hierarchy diagram
2. Database schema (tables, relationships)
3. API endpoint documentation:
   - Routes
   - Request/response formats
   - Authentication requirements
4. State management approach
5. Key algorithms/pseudocode for AI features

Style:
- Technical documentation format
- Code snippets where relevant
- Tables for structured data
- Color palette: #F7F6F3, #8B0000, #111111
- Monospace font for code sections

Deliverable:
An LLD document detailed enough for implementation.`}
    />
  );
}
