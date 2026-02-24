import { StepTemplate } from "../StepTemplate";

export default function TestStep() {
  return (
    <StepTemplate
      stepNumber={7}
      headline="Test & Quality Assurance"
      subtext="Ensure the application works correctly and handles edge cases."
      explanation="Write and run tests to verify functionality. Test user flows, AI features, error handling, and performance. Fix any bugs discovered during testing."
      lovablePrompt={`Create a testing suite and QA checklist for an AI Resume Builder.

Requirements:
1. Test cases for core features:
   - User authentication flows
   - Resume CRUD operations
   - AI feature responses
   - PDF export functionality
2. Edge case handling:
   - Empty resumes
   - Very long content
   - Special characters
   - Network failures
3. Performance benchmarks
4. Cross-browser testing checklist
5. Accessibility audit

Style:
- Organized test documentation
- Checklist format for manual testing
- Code snippets for automated tests
- Color palette: #F7F6F3, #8B0000, #111111

Deliverable:
A comprehensive testing plan with documented results.`}
    />
  );
}
