# BriefReady — Round 2 Project Submission

**Team:** Expedtioner (Team Leader: Piyush)  
**Event:** CodeWarriors India 2026 — Round 2 (The Build)  
**Submission Window:** Sun, 20 Dec 2026, 10:00 AM IST – Wed, 23 Dec 2026, 10:00 AM IST  
**Live Project Link:** `[Paste public deployed URL here]`  
**Source-Code Repository:** `[Paste public GitHub repo URL here]`

---

## 1. Overview

Clients rarely send clear project briefs. They send messages like *"we need a modern, simple website done soon, maybe with payments."* BriefReady lets anyone paste that raw request and immediately receive a structured, editable draft brief—separating confirmed requirements from vague wording and missing decisions, with concrete deliverables and client questions ready to send.

No login, walkthrough, or API key is required. Anyone opening the link can use the full workflow immediately.

---

## 2. List of Completed Features

- **Core brief-review workflow (end to end):**
  - `01` **Original request** — kept verbatim in quotes
  - `02` **Confirmed requirements** — specific statements ready to act on
  - `03` **Unclear wording** — every vague or hedging term quoted in context
  - `04` **Decisions still missing** — domain-aware gaps plus *why each matters*
  - `05` **Deliverables checklist** — concrete checklist items inferred from the request
  - `06` **Questions for the client** — prioritized top questions (example sites come from a built-in 2026 reference list, not a live search)
  - `07` **Summary to send the client** — short, ready-to-paste follow-up message
- **Full editing & copying:** Every brief section uses an auto-growing editable textarea with its own **Copy** button, plus a sticky top-bar **Copy brief** button that exports the entire brief as Markdown.
- **Clarity score (0–100%):** Animated progress bar colored across four levels (*Pure fog*, *Getting clearer*, *Mostly clear*, *Crystal clear*), showing confirmed vs. unclear vs. missing counts. **Note:** This score is a rough rule-based guide for comparing two versions of a request, not a precise grade.
- **Fuzzy-word highlighter:** Displays the original request again with vague and hedging phrases highlighted in pale yellow (or confirms when none are detected).
- **Always-visible client-speak translator:** Lists a concise, humorous freelancer translation directly below the highlighter for each unique fuzzy term (e.g., `‘soon’ = please tell me a date`), deduplicated with repeat counts.
- **Compare view (Vague vs. Clear):** Side-by-side live editors pre-loaded with a vague and clarified Bakery request showing the clarity score delta (`14%` → `90%`, `+76%`) and fuzzy words cut (`10` → `0`).
- **Try a sample & 34 categorized examples:** One-click **Try a sample** button that types a random client request and auto-generates its brief, plus a filterable library of 34 samples across 8 categories.
- **Hold-to-clear safety:** 1-second accessible hold button prevents accidental resets.
- **Light & dark theme switch:** Sliding sun/moon pill toggle across every view, persisted in `localStorage`.

---

## 3. Verified Sample Test Results

| Sample request | Score | Level | Confirmed | Unclear | Missing | Fuzzy words |
| --- | ---: | --- | ---: | ---: | ---: | ---: |
| Bakery website (V1 — vague) | **14%** | Pure fog | 3 | 10 | 8 | 10 |
| Bakery website (V2 — clarified) | **90%** | Crystal clear | 9 | 0 | 1 | 0 |
| Football data | **17%** | Pure fog | 2 | 5 | 5 | 5 |
| Gym app | **30%** | Getting clearer | 3 | 2 | 5 | 2 |
| College tech fest | **33%** | Getting clearer | 4 | 2 | 6 | 2 |
| IPL match data | **40%** | Getting clearer | 2 | 0 | 3 | 0 |
| Café market research | **60%** | Mostly clear | 3 | 0 | 2 | 0 |

---

## 4. Technology & Implementation Details

- **Stack:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide icons.
- **Fonts:** Fraunces (editorial display serif), DM Sans (UI & body text), IBM Plex Mono (tabular numbers and section indices).
- **Client-side deterministic engine (`src/lib/analyzer.ts`):**
  - Runs 100% in the browser—zero latency, zero API cost, zero login wall, and guaranteed uptime for judges.
  - Adapts missing-decision checks automatically to four project types: **build** (sites/apps/branding/video), **data** (datasets/stats/analysis), **event** (invitations/RSVPs/weddings), and **general**.
  - Renders fuzzy-word highlights using safe structured React tokens rather than raw HTML injection.
  - Uses GPU-composited `transform: scaleX(...)` animations and respects `prefers-reduced-motion`.
  - Uses Tailwind v4 class-based dark mode (`@custom-variant dark`) synced with semantic CSS variables and `localStorage`.

---

## 5. Changes Made to the Original Plan

1. **Fixed three real analyzer bugs discovered during testing:**
   - **Budget false positives:** Words like *customers*, *members*, and *orders* previously satisfied `Budget` because `rs` matched inside them. Fixed with strict word boundaries (`\b(?:rs\.?|inr|usd)\b`).
   - **Deadline false positives:** The word *maybe* previously satisfied `Deadline` because `may[a-z]*` matched inside it. Fixed to match exact month names/abbreviations only.
   - **Straight-apostrophe hedge miss:** Typing `we'll see` with a standard keyboard apostrophe was ignored because the list only contained curly `we’ll see`. Both variants now match cleanly.
2. **Added diagnostic & comparison tools beyond the baseline brief generator:**
   - Animated 0–100% **Clarity score** with four human-readable tiers.
   - **Fuzzy-word highlighter** paired with always-visible **Client-speak translations**.
   - **Compare** tab to demonstrate how concrete budget, date, and feature details raise the score.
   - **Try a sample** typing button alongside the 34 categorized sample requests.
   - Accessible sliding **Light / Dark** pill switch.
3. **Redesigned into a calm editorial workspace:**
   - Replaced the initial multi-color cream/purple/teal/coral styling and separate rounded boxes with a restrained paper/charcoal palette, single primary charcoal action, **Fraunces** + **DM Sans** + **IBM Plex Mono** typography, and a unified document sheet with hairline dividers—making the yellow highlights and clarity bar carry immediate visual priority.

---

## 6. Three Major Improvements Planned for Round 3

*(All three are functional product capabilities, not cosmetic tweaks.)*

1. **Hybrid AI + Rule-Based Analysis:** Add an optional server-proxied Gemini/LLM review layer that catches contextual ambiguity, conflicting requirements, and niche domain gaps regex rules cannot detect—while keeping the transparent rule-based clarity score as a deterministic baseline.
2. **Interactive Client Reply Link & Rich Exports:** Generate a shareable read-only link where the client answers the missing questions directly inside a clean form; submitted answers automatically update the confirmed requirements, deliverables checklist, and clarity score. Pair this with formatted PDF, DOCX, WhatsApp, and email exports.
3. **Saved Brief History & Revision Tracking:** Persist client briefs with version snapshots (V1 → V2 → V3) so freelancers and teams can track how a request's clarity score improved over time, search past briefs, and reuse custom question templates across recurring project types.

---

## 7. Pre-Submission Checklist

- [ ] Publish the app publicly and verify the URL opens **in an Incognito window without sign-in**.
- [ ] Push to a **public GitHub repository** and paste the live URL and PDF URL into `README.md`.
- [ ] Export `ROUND2_PDF.html` to PDF (`Ctrl/Cmd + P` → **Save as PDF**), host it publicly (e.g., Google Drive set to *"Anyone with the link can view"*), and test in Incognito.
- [ ] Have **only the team leader** submit once in the official group form before **Wed, 23 Dec 2026, 10:00 AM IST**.
