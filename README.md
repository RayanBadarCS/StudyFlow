# StudyFlow

StudyFlow is a calm, accessible learning dashboard designed around retrieval practice and deliberate review.

## Product principles

- Make the next action obvious: the dashboard surfaces one focused review at a time.
- Respect cognitive load: progressive disclosure keeps the interface quiet and scannable.
- Show momentum, not judgment: streaks and progress provide gentle feedback.
- Design for everyone: semantic structure, visible focus states, descriptive labels, and responsive layouts are part of the product.

## Current slice

The first vertical slice is a responsive Next.js dashboard with active subjects, review prioritization, weekly progress, and a production-oriented Docker/CI foundation.

## Local development

Run npm install, then npm run dev. Open http://localhost:3000.

## Quality gate

Every push and pull request runs the production build in GitHub Actions. Future slices will add unit tests, persistence, authentication, and deployment environment checks.
