import { StepTemplate } from "../StepTemplate";

export default function ShipStep() {
  return (
    <StepTemplate
      stepNumber={8}
      headline="Ship & Deploy"
      subtext="Deploy the application and prepare for launch."
      explanation="Deploy your AI Resume Builder to production. Set up monitoring, configure domains, and prepare launch materials. Make the app available to users."
      lovablePrompt={`Create a deployment and launch checklist for an AI Resume Builder.

Requirements:
1. Deployment configuration:
   - Environment variables
   - Database setup
   - CDN configuration
   - SSL certificates
2. Pre-launch checklist:
   - Final bug fixes
   - Performance optimization
   - Security review
3. Launch materials:
   - Landing page
   - Documentation
   - Support channels
4. Post-launch monitoring setup

Style:
- Checklist format with status indicators
- Deployment diagrams
- Clean, organized layout
- Color palette: #F7F6F3, #8B0000, #111111

Deliverable:
A deployed, production-ready AI Resume Builder application.`}
    />
  );
}
