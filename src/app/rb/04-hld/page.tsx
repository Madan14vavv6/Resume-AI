import { StepTemplate } from "../StepTemplate";

export default function HLDStep() {
  return (
    <StepTemplate
      stepNumber={4}
      headline="High-Level Design"
      subtext="Design the user flows and core features of the application."
      explanation="Create user journey maps, define core features, and design the information architecture. Focus on the user experience before diving into implementation details."
      lovablePrompt={`Create a high-level design document for an AI Resume Builder.

Requirements:
1. User journey map (3-4 key flows):
   - New user onboarding
   - Resume creation flow
   - AI optimization flow
   - Export/share flow
2. Core feature list with priorities
3. Information architecture (site map)
4. Key user stories (5-7 stories)

Style:
- Flow diagrams using simple boxes and arrows
- Feature list with priority badges
- Clean, organized layout
- Color palette: #F7F6F3, #8B0000, #111111
- Generous whitespace

Deliverable:
An HLD document that guides the detailed design phase.`}
    />
  );
}
