# Test Specifications

## Unit Tests (Vitest + React Testing Library)

### CommitForm.test.tsx
- [ ] renders without crash
- [ ] shows decision textarea, prediction input, and confidence selector (1–5)
- [ ] typing a decision + prediction + confidence and clicking Commit calls onSubmit with correct data shape
- [ ] empty decision text shows validation message and blocks submit
- [ ] empty prediction text shows validation message and blocks submit
- [ ] confidence defaults to 3 (neutral)
- [ ] Cmd/Ctrl+Enter triggers commit when form is valid
- [ ] commit button is disabled when decision or prediction is empty

### DecisionList.test.tsx
- [ ] renders without crash
- [ ] displays "No commits yet" when empty
- [ ] renders a list item for each decision with hash, timestamp, decision text, prediction, and confidence badge
- [ ] unresolved decisions show three resolve buttons (Correct / Incorrect / Partial)
- [ ] resolved decisions show their resolution status badge instead of resolve buttons
- [ ] clicking Correct on an unresolved decision calls onResolve with decision id and "correct"

### ScoreCard.test.tsx
- [ ] renders without crash
- [ ] shows "—" or 0% when no decisions have been resolved
- [ ] shows correct percentage when decisions are resolved (e.g., 2 correct out of 3 resolved = 67%)
- [ ] confidence-weighted score differs from simple percentage when confidence levels vary
- [ ] displays total resolved count and total committed count

### useDecisions.test.ts (hook test via renderHook)
- [ ] returns empty array on first load when localStorage is empty
- [ ] addDecision creates a new decision with unique hash and ISO timestamp
- [ ] resolveDecision updates the correct decision's status and resolution date
- [ ] decisions persist to localStorage after add and reload on next hook mount
- [ ] hash is a 7-character alphanumeric string

## User Journey Tests

### Primary Workflow
1. App loads → commit form is visible and focused in the hero, decision log shows empty state, score shows "—"
2. User types "Hire senior engineer without technical interview", prediction "They stay 12+ months", confidence 4 → clicks Commit
3. Decision appears in log below with hash (e.g., `a3f9b2c`) and timestamp
4. User refreshes page → decision is still there (localStorage persistence)
5. User clicks "Correct" on the resolved decision → accuracy score updates to 100% (1/1 resolved)
6. User commits a second decision, resolves it as "Incorrect" → score drops to 50% (1/2 resolved)

## Acceptance Criteria Checklist
(Reviewer verifies these against PRD.md features)
- [ ] AC: From page load, a user can type a decision, enter a prediction, select a confidence level, and hit commit — the decision appears in the log with a unique hash and timestamp within 5 seconds, without navigating away or scrolling.
- [ ] AC: User can resolve any past decision, and the accuracy score recalculates instantly to reflect the percentage of correct predictions weighted by confidence.
