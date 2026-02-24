import { StepTemplate } from "../StepTemplate";

export default function ProblemStep() {
  return (
    <StepTemplate
      stepNumber={1}
      headline="Define the Problem"
      subtext="Clearly articulate what problem your AI Resume Builder solves and for whom."
      explanation="In this step, you'll define the core problem your AI Resume Builder addresses. Focus on understanding the pain points of job seekers and how your solution helps them create better resumes faster."
      lovablePrompt={`Create a problem statement section for an AI Resume Builder app.

Requirements:
1. A clear headline stating the problem
2. Three key pain points job seekers face
3. Statistics or data supporting the problem
4. A brief explanation of who this affects

Style:
- Clean, professional design
- Use the color palette: background #F7F6F3, primary #8B0000, text #111111
- Serif fonts for headings, sans-serif for body
- Generous whitespace
- No gradients or flashy effects

Deliverable:
A single-page problem definition section that clearly communicates why this product needs to exist.`}
    />
  );
}
