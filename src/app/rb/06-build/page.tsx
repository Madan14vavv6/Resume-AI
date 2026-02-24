import { StepTemplate } from "../StepTemplate";

export default function BuildStep() {
  return (
    <StepTemplate
      stepNumber={6}
      headline="Build the Application"
      subtext="Implement the core features and functionality."
      explanation="Write the actual code to build the AI Resume Builder. Focus on getting the core features working: user authentication, resume creation, AI suggestions, and export functionality."
      lovablePrompt={`Build the core functionality of an AI Resume Builder application.

Requirements:
1. User authentication (sign up, login, logout)
2. Resume creation interface:
   - Personal info section
   - Experience section (add/edit/delete)
   - Education section
   - Skills section
3. AI optimization features:
   - Suggest improvements button
   - Rewrite bullet points
   - ATS keyword suggestions
4. Preview and export (PDF generation)

Style:
- Clean, professional UI
- Color palette: #F7F6F3 background, #8B0000 primary, #111111 text
- Responsive design
- Form validation
- Loading states

Deliverable:
A functional resume builder with AI features that users can interact with.`}
    />
  );
}
