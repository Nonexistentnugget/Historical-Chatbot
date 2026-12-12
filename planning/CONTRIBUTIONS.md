# Project Contributions & Task Ownership

## Team Overview
* **Nathan Troy (`@nathan-troy`)** – Project Architecture, Express Backend, GroqCloud LLM Integration, Core UI/UX, Planning, Manual Testing & Accessibility (`WCAG 2.2`)
* **Kyle Tucker (`@Nonexistentnugget`)** – Full-Stack Integration, Frontend Components, Rich Media & Gameplay Features, Wireframes, Manual Testing & Automated Test Suites
* **David Akpagbula (`@Davidakpagbula`)** – CSS & UI Adjustments

---

## Development & Deliverable Ownership

| Area | Specific Deliverable / Feature | Primary Author | Reviewed / Merged By |
| :--- | :--- | :--- | :--- |
| **Core Backend** | Express backend skeleton & keyword response handler | `@nathan-troy` | — |
| **Core Backend** | GroqCloud LLM fallback for open-ended questions (`PR #34`) | `@nathan-troy` | `@Nonexistentnugget` |
| **Core Backend** | Port configuration (`5000` → `5001`) & frontend/backend connection (`PR #19`, `PR #46`) | `@Nonexistentnugget` | `@nathan-troy` |
| **Core Features** | Routing, Settings page, & Emperor Norton court mechanics | `@nathan-troy` | — |
| **Core Features** | Royal Treasury points system, shop, & unlockable Gold theme (`PR #39`) | `@nathan-troy` | `@Nonexistentnugget` |
| **Core Features** | Predefined responses, clickable prompts, & timestamps (`PR #26`, `PR #27`) | `@Nonexistentnugget` | `@nathan-troy` |
| **Core Features** | Embedded YouTube & image media responses (`PR #37`) | `@Nonexistentnugget` | `@nathan-troy` |
| **UI & Refactoring** | Full-viewport parchment layout, royal crest header, typing indicator, & broadsheet polish | `@nathan-troy` | — |
| **UI & Refactoring** | Navbar component, `About.jsx` extraction, Imperial Favour gradient, & component CSS refactor (`PR #28`, `PR #45`, `PR #51`) | `@Nonexistentnugget` | `@nathan-troy` |
| **UI & Styling** | CSS & UI adjustments (`PR #47`, `PR #48`, `PR #55`) | `@Davidakpagbula` | `@nathan-troy` (`#48`) / — (`#47`, `#55`) |
| **Planning Docs** | Functional & Non-Functional Requirements specifications (`planning/`) | `@nathan-troy` & `@Nonexistentnugget` | Cross-reviewed (`PR #42`) |
| **Planning Docs** | Wireframes PDF (`PR #44`, `PR #52`) | `@Nonexistentnugget` | `@nathan-troy` |
| **Planning Docs** | User Personas & Stories, & UX Journey Map | `@nathan-troy` | — |
| **Documentation** | `README.md` setup/historical guides & `App.jsx` JSDoc comments | `@nathan-troy` | — |
| **Documentation** | In-game How-to-Play guide & component JSDoc comments (`PR #33`) | `@Nonexistentnugget` | `@nathan-troy` |
| **QA & Testing** | Frontend & backend automated test suites (`PR #49`) | `@Nonexistentnugget` | `@nathan-troy` |
| **QA & Testing** | Manual testing & test log documentation (`PR #49`, `PR #56`) | `@nathan-troy` & `@Nonexistentnugget` | Cross-reviewed (`PR #56`) |
| **QA & Testing** | WAVE `WCAG 2.2` accessibility verification, input validation, & repository maintenance | `@nathan-troy` | `@Nonexistentnugget` (`PR #54`) |

---

## Development Timeline Summary
* **Phase 1 — Planning & Foundation (Early Nov – Nov 18):** Initial project planning (requirements, wireframes, user personas, and UX flows) was completed upfront, alongside `@nathan-troy` establishing the repository, initial chat UI, Points System, and Express backend skeleton.
* **Phase 2 — Full-Stack Build (Nov 19 – Dec 6):** `@nathan-troy` and `@Nonexistentnugget` connected the frontend and backend and built all core features (court mechanics, GroqCloud LLM fallback, Royal Treasury shop, rich media responses, routing, and guides) using peer-reviewed Pull Requests.
* **Phase 3 — Documentation Upload, Testing & Polish (Dec 7 – Dec 12):** `@nathan-troy` and `@Nonexistentnugget` formalised and committed the planning deliverables to the `planning/` directory, completed manual and automated testing (`testing/`), and performed `WCAG 2.2` accessibility verification.
