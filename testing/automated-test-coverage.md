# Automated Test Coverage

This matrix maps each requirement to the automated tests that currently cover it. It is a coverage guide, **not a run-by-run results log**. Run the frontend suite with `cd frontend/client && npm test`, or the backend suite with `cd backend && npm test`; each test runner reports that run's results.

The frontend `App` tests mock backend requests. Backend tests separately exercise the chat engine, controller, routes, and Groq integration; Groq requests use mocked `fetch` calls and do not contact the external service. Requirements marked **Not automated** still need the acceptance checks in the linked requirement documents, often manually.

## Frontend component audit

Behavior-bearing components, pages, and hooks have focused tests or are exercised through `App`. The navbar and chat header are covered by app-level navigation/rendering tests, so separate unit tests would mostly duplicate coverage. The entry-point wiring and CSS are better checked through a production build and browser-level checks for layout, contrast, and responsive behavior.

## Status key

- **Covered** — the current automated test checks the main behavior named in the requirement.
- **Partial** — some behavior is tested, but the full acceptance check is not.
- **Not automated** — no automated test currently covers the requirement.
- **N/A** — explicitly not part of the current release.

## Functional requirements

| Requirement | Automated test coverage | Status |
|---|---|---|
| FR1.1 — Load dialogue rules and prompts | [court.test.js](../backend/data/topics/court.test.js), [lore.test.js](../backend/data/topics/lore.test.js), and [offences.test.js](../backend/data/topics/offences.test.js) exercise every topic rule; [suggestions.test.js](../backend/data/suggestions.test.js) checks starter prompt data. [server.test.js](../backend/server.test.js) verifies server startup and its health endpoint. | Covered |
| FR1.2 — Contextual suggested prompts | [suggestions.test.js](../backend/data/suggestions.test.js) checks every contextual prompt group; [MessageList.test.jsx](../frontend/client/src/components/MessageList.test.jsx) checks the three-prompt limit; [App.test.jsx](../frontend/client/src/App.test.jsx) verifies selection submits and displays a reply. | Covered |
| FR1.3 — Chronological messages and attribution | [App.test.jsx](../frontend/client/src/App.test.jsx) checks that a submitted message receives and displays a reply; multiple-message order, timestamps, and avatar attribution are not checked. | Partial |
| FR1.4 — Free-text topic routing | [court.test.js](../backend/data/topics/court.test.js), [lore.test.js](../backend/data/topics/lore.test.js), and [offences.test.js](../backend/data/topics/offences.test.js) exercise every keyword rule in their respective topic modules. | Covered |
| FR1.5 — “Frisco” penalty | [chatEngine.test.js](../backend/services/chatEngine.test.js) checks the favour and dollar penalties, including clamping dollars at zero. | Covered |
| FR1.6 — Deterministic and optional AI fallback | [chatEngine.test.js](../backend/services/chatEngine.test.js) checks deterministic fallback, successful AI reply, and fallback on request failure; timeout duration is not measured. | Partial |
| FR1.7 — Prevent empty or whitespace-only input | [App.test.jsx](../frontend/client/src/App.test.jsx) checks whitespace-only citizen names and chat messages; separate empty-string cases are not checked. | Partial |
| FR1.8 — Voice narration and volume | [Settings.test.jsx](../frontend/client/src/pages/Settings.test.jsx) checks voice controls; [useSpeech.test.js](../frontend/client/src/hooks/useSpeech.test.js) checks speech invocation and volume. The complete Settings-to-reply flow is not covered. | Partial |
| FR1.9 — Image and video replies | [YouTubeEmbed.test.jsx](../frontend/client/src/components/YouTubeEmbed.test.jsx) checks valid/invalid IDs and iframe title; [Norton_avatar.test.jsx](../frontend/client/src/components/Norton_avatar.test.jsx) checks image alt text and fallback. Captions and failure of embedded media are not covered. | Partial |
| FR2.1 — Declare and edit citizen name | [App.test.jsx](../frontend/client/src/App.test.jsx) checks the submitted name; [InputControls.test.jsx](../frontend/client/src/components/InputControls.test.jsx) checks the name limit and Change callback. Display beside messages and end-to-end editing are not checked. | Partial |
| FR2.2 — Track and display player status | [court.test.js](../backend/data/topics/court.test.js), [lore.test.js](../backend/data/topics/lore.test.js), and [offences.test.js](../backend/data/topics/offences.test.js) check rule effects; [StatsBar.test.jsx](../frontend/client/src/components/StatsBar.test.jsx) checks mood tiers and progress; [App.test.jsx](../frontend/client/src/App.test.jsx) checks status updates through purchase and banishment flows. | Covered |
| FR2.3 — Favour-driven behavior and mood | The topic tests check configured high/low response variants; [StatsBar.test.jsx](../frontend/client/src/components/StatsBar.test.jsx) checks favour mood tiers. | Covered |
| FR2.4 — Banishment and pardon | [App.test.jsx](../frontend/client/src/App.test.jsx) checks banished status, disabled chat, pardon purchase, and return to court; [InputControls.test.jsx](../frontend/client/src/components/InputControls.test.jsx) checks the pardon affordability threshold. | Covered |
| FR2.5 — Imperial Certificate milestone | Future work; not in the current release. | N/A |
| FR3.1 — Treasury balance validation | [TreasuryShop.test.jsx](../frontend/client/src/components/TreasuryShop.test.jsx) checks affordability; [App.test.jsx](../frontend/client/src/App.test.jsx) checks purchase, exact balance deduction, and the Owned state. | Covered |
| FR3.2 — Favour-boosting purchases | No automated test for favour bonuses or currency deduction. | Not automated |
| FR3.3 — Permanent unlocks | [TreasuryShop.test.jsx](../frontend/client/src/components/TreasuryShop.test.jsx) checks the Owned state; [App.test.jsx](../frontend/client/src/App.test.jsx) checks purchasing and storing a title unlock. Other titles, theme purchase, and persistence after reload are not covered. | Partial |
| FR3.4 — Gold theme and title builder | [Settings.test.jsx](../frontend/client/src/pages/Settings.test.jsx) checks locked options and title components; [App.test.jsx](../frontend/client/src/App.test.jsx) checks a title unlock. Applying gold theme and title across the main view is not covered. | Partial |
| FR4.1 — Interactive How to Play guide | [How_to_play.test.jsx](../frontend/client/src/pages/How_to_play.test.jsx) checks selection and guide content for all topics. | Covered |
| FR4.2 — Historical About page | [About.test.jsx](../frontend/client/src/pages/About.test.jsx) checks the proclamation and key biography content; [App.test.jsx](../frontend/client/src/App.test.jsx) checks navigation. Historical accuracy still needs source review. | Partial |
| FR5.1 — Top-level navigation | [App.test.jsx](../frontend/client/src/App.test.jsx) checks navigation from Home to each main view and back; navigation from every view is not checked. | Partial |
| FR5.2 — Session and settings persistence | [App.test.jsx](../frontend/client/src/App.test.jsx) checks visual settings after remount, an owned title in local storage, and session reset defaults; an actual browser reload is not simulated. | Partial |
| FR5.3 — Plain-text transcript export | [Settings.test.jsx](../frontend/client/src/pages/Settings.test.jsx) checks the downloaded filename and ordered plain-text content without timestamps. | Covered |
| FR5.4 — Conversation and game-state reset | [App.test.jsx](../frontend/client/src/App.test.jsx) checks resets from Home and Settings, restored values, and retention of the declared name. Retention of unlocks and preferences during reset is not checked. | Partial |

## Non-functional requirements

| Requirement | Automated test coverage | Status |
|---|---|---|
| NFR1.1 — Consistent character persona | No automated persona evaluation; use the varied-prompt manual check. | Not automated |
| NFR1.2 — Historical factual accuracy | No automated fact-check; cross-reference claims with historical sources. | Not automated |
| NFR2.1 — Reply latency and AI fallback | [App.test.jsx](../frontend/client/src/App.test.jsx) checks the visible chat fallback on an HTTP error; backend fallback is tested, but the 5-/10-second latency thresholds and actual 8-second timeout duration are not measured. | Partial |
| NFR2.2 — Initial load time | No automated load-time measurement. | Not automated |
| NFR3.1 — WCAG 2.2 AA accessibility | Tests check selected names, labels, and dialog/video semantics; [OnboardingScroll.test.jsx](../frontend/client/src/components/OnboardingScroll.test.jsx) checks a labelled, keyboard-dismissible dialog. There is no automated accessibility scan or full manual audit. | Partial |
| NFR3.2 — Visual and auditory settings | [App.test.jsx](../frontend/client/src/App.test.jsx) checks dark-mode and text-scale persistence; [Settings.test.jsx](../frontend/client/src/pages/Settings.test.jsx) and [useSpeech.test.js](../frontend/client/src/hooks/useSpeech.test.js) check narration controls and volume. Consistency across all views is not checked. | Partial |
| NFR4.1 — Data minimisation and disclosure | [App.test.jsx](../frontend/client/src/App.test.jsx) checks that visual preferences persist; [groqService.test.js](../backend/services/groqService.test.js) checks the AI request payload. Consent disclosure, storage boundaries, and clearing settings are not tested. | Partial |
| NFR4.2 — Input limits and safe rendering | [App.test.jsx](../frontend/client/src/App.test.jsx) and [InputControls.test.jsx](../frontend/client/src/components/InputControls.test.jsx) check the 24- and 300-character limits; [chatEngine.test.js](../backend/services/chatEngine.test.js) checks server-side truncation; [MessageList.test.jsx](../frontend/client/src/components/MessageList.test.jsx) checks markup-like input renders as text. | Covered |
| NFR5.1 — Responsive layouts and text scaling | No automated viewport/overflow checks. | Not automated |
| NFR5.2 — Cross-browser compatibility | No automated cross-browser run. | Not automated |
| NFR6.1 — Usability of game mechanics | No automated usability test; conduct the specified user sessions. | Not automated |
| NFR6.2 — Graceful backend and media failures | [App.test.jsx](../frontend/client/src/App.test.jsx) checks a chat HTTP error fallback; [Norton_avatar.test.jsx](../frontend/client/src/components/Norton_avatar.test.jsx) checks image failure fallback; [chatController.test.js](../backend/controllers/chatController.test.js) checks an error response. Recovery timing and unavailable voice are not covered. | Partial |

## Backend test coverage

| Backend area | Automated test coverage | Status |
|---|---|---|
| Topic rules | [court.test.js](../backend/data/topics/court.test.js), [lore.test.js](../backend/data/topics/lore.test.js), and [offences.test.js](../backend/data/topics/offences.test.js) separately exercise every rule, including reply variants, state changes, and media fields. Historical accuracy still requires source review. | Covered |
| Suggestions | [suggestions.test.js](../backend/data/suggestions.test.js) checks starter prompt structure, every contextual suggestion group, the default fallback, and the maximum prompt count. | Covered |
| Chat engine | [chatEngine.test.js](../backend/services/chatEngine.test.js) covers name substitution, banishment, Frisco penalties, server-side message truncation, and AI/deterministic fallback behavior. | Covered |
| Groq integration | [groqService.test.js](../backend/services/groqService.test.js) and [chatEngine.test.js](../backend/services/chatEngine.test.js) cover missing keys, successful replies, request payloads, and deterministic fallback after failures. The 8-second timeout duration is not measured. | Partial |
| HTTP controller | [chatController.test.js](../backend/controllers/chatController.test.js) checks suggestion/chat response shapes and the controller's error response. | Covered |
| Express chat routes | [chatRoutes.test.js](../backend/routes/chatRoutes.test.js) sends HTTP requests to both chat endpoints on a temporary local server. | Covered |
| Server startup and health endpoint | [server.test.js](../backend/server.test.js) starts the actual server process on a temporary port and checks `GET /`. | Covered |

Update this matrix when tests are added, removed, or their coverage changes. Record manual execution results separately in [manual-test-log.md](./manual-test-log.md).
