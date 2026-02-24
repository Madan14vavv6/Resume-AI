import { StepTemplate } from "../StepTemplate";

export default function MarketStep() {
  return (
    <StepTemplate
      stepNumber={2}
      headline="Market Research"
      subtext="Analyze the competitive landscape and identify your target market."
      explanation="Research existing resume builders, identify gaps in the market, and define your unique value proposition. Understand your target audience demographics and needs."
      lovablePrompt={`Create a market research section for an AI Resume Builder app.

Requirements:
1. Target audience definition (demographics, pain points)
2. Competitive analysis (3-4 competitors with pros/cons)
3. Market size estimation
4. Unique value proposition statement
5. Positioning statement

Style:
- Professional, data-focused layout
- Use cards for competitor comparison
- Clean tables for data presentation
- Color palette: background #F7F6F3, accent #8B0000, text #111111
- Serif headings, sans-serif body text

Deliverable:
A comprehensive market research page that validates the opportunity.`}
    />
  );
}
