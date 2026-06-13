# gut.sh — Product Requirements Document

## Problem
Visionary founders make high-stakes decisions on intuition every day, but they have no system to validate whether their gut is actually right over time. Dashboards tell them what happened yesterday; nothing tracks the quality of the bold calls they're making right now. Without a feedback loop, founders either over-analyze and move too slow, or leap blindly without ever refining their judgment. The result: uncalibrated intuition that never improves.

## Target Users
Visionary technical founders (solo or small-team, pre-seed to Series A) who make consequential decisions daily on instinct — hiring calls, product pivots, market bets — and want to systematically improve their judgment rather than rely on memory and rationalization.

## Core Feature (default: exactly ONE)
- **Decision Commit**: A frictionless, terminal-style hero interface where the founder types what they decided, what they predict will happen, and sets a confidence level (1–5). On commit, the system generates a git-style short hash and timestamp, persists it to localStorage, and displays it in the decision log below. — Acceptance Criteria: From page load, a user can type a decision, enter a prediction, select a confidence level, and hit commit — the decision appears in the log with a unique hash and timestamp within 5 seconds, without navigating away or scrolling.

## Should Have (optional — only if the ONE feature requires it)
- **Resolution & Accuracy Score**: Each unresolved decision in the log has resolve actions (correct / incorrect / partial). Resolving a decision updates a running accuracy score displayed at the top of the log. The score is weighted by confidence level (high-confidence correct predictions count more). — Acceptance Criteria: User can resolve any past decision, and the accuracy score recalculates instantly to reflect the percentage of correct predictions weighted by confidence.

## Out of Scope (v1) — LIST AT LEAST 3 things explicitly NOT being built
- **Social/sharing features**: Decisions are deeply personal and often sensitive — sharing dilutes the raw accountability that makes the tool work. Founder vulnerability requires privacy.
- **Team/multiplayer decision tracking**: Individual intuition calibration is fundamentally a solo practice. Team dynamics introduce consensus noise that contaminates the signal of personal judgment.
- **AI-powered decision analysis or recommendations**: The entire premise is tracking RAW human intuition. AI suggestions would contaminate the data and defeat the purpose of measuring unaided gut instinct.
- **Integration with external dashboards (analytics, CRM, Stripe)**: gut.sh is about what's in your gut, not what's in your data. External data pulls shift focus from intuition to analytics.

## Success Metrics
- Primary: User commits a gut decision with prediction and confidence in under 5 seconds from page load
- Secondary: User returns within 2 weeks to resolve at least one prediction

## Design Principles
- **Friction is the enemy** — the interface must feel as fast as typing a terminal command. No modals, no wizards, no multi-step flows.
- **The commit metaphor is the mental model** — decisions are committed, immutable, hashable. The UI borrows from git's vocabulary (commit, hash, log, resolve) to make tracking feel native to technical founders.
- **The hero contains the working ONE feature directly** — the commit form is the first thing visible, focused, and ready. No "Get Started" button, no onboarding overlay.
