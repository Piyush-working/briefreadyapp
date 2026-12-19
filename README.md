# BriefReady

**Turn vague client project requests into clear, editable draft briefs.**

Built by **Team Expedtioner** for **CodeWarriors India 2026 — Round 2 (The Build)**.

- **Live App:** [https://briefreadyapp-gamma.vercel.app](https://briefreadyapp-gamma.vercel.app)
- **Source Code:** [https://github.com/Piyush-working/briefreadyapp](https://github.com/Piyush-working/briefreadyapp)
- **Round 2 PDF:** [View Round 2 Submission PDF](YOUR_GOOGLE_DRIVE_LINK)

---

## What It Does

Freelancers and agencies routinely receive messy messages like *"we need a modern, simple website done soon, maybe with payments."* BriefReady turns that request directly into a structured, editable project brief—with zero sign-in, zero setup, and instant feedback:

1. **Clarity score (0–100%):** Animated progress bar across four tiers:
   - `0–24%` — **Pure fog**
   - `25–49%` — **Getting clearer**
   - `50–74%` — **Mostly clear**
   - `75–100%` — **Crystal clear**
   *(The score is a rough rule-based guide for comparing two versions of a request, not a precise grade.)*
2. **Fuzzy-word highlighter:** Displays the original request again with vague and hedging phrases highlighted in pale yellow (or confirms when none are found).
3. **Always-visible client-speak translator:** Shows a concise, humorous line under the highlighter for every unique fuzzy term found (e.g., `‘soon’ = please tell me a date`).
4. **Seven editable brief sections in one clean sheet:**
   - `01` Original request (quoted verbatim)
   - `02` Confirmed requirements
   - `03` Unclear wording
   - `04` Decisions still missing (and why each matters)
   - `05` Deliverables checklist
   - `06` Questions for the client (with example sites from a built-in 2026 reference list)
   - `07` Ready-to-send summary message
5. **Copy & editing:** Edit any section directly (auto-growing textareas), copy any individual section, or copy the full Markdown brief with one click.
6. **Compare view:** Side-by-side editor comparing an initial vague request against a clarified version, showing the live clarity score delta and reduction in fuzzy wording.
7. **Try a sample & 34 categorized examples:** One-click **Try a sample** button (types a random client request and generates its brief) plus 34 curated samples across 8 categories.
8. **Hold-to-clear & Light/Dark theme switch:** Accessible 1-second hold button to prevent accidental clears, and a sliding sun/moon pill switch persisted in `localStorage`.

---

## Sample Test Results

| Sample request | Clarity score | Level | Fuzzy words | Missing decisions |
| --- | ---: | --- | ---: | ---: |
| Bakery website (V1 — vague) | `14%` | Pure fog | 10 | 8 |
| Bakery website (V2 — clarified) | `90%` | Crystal clear | 0 | 1 |
| Football data | `17%` | Pure fog | 5 | 5 |
| Gym app | `30%` | Getting clearer | 2 | 5 |
| College tech fest | `33%` | Getting clearer | 2 | 6 |
| IPL match data | `40%` | Getting clearer | 0 | 3 |
| Café market research | `60%` | Mostly clear | 0 | 2 |

---

## Technology & Architecture

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide icons
- **Typography:** Fraunces (editorial display serif), DM Sans (body/UI), IBM Plex Mono (tabular numbers & indices)
- **Analyzer engine (`src/lib/analyzer.ts`):** Pure client-side deterministic ruleset (no backend, no API keys, no sign-in required).
  - Domain-aware missing-decision checks for **build**, **data**, **event/invitation**, and **general** requests.
  - Safe React token rendering for fuzzy highlights (no raw HTML injection).
  - Word-boundary matching verified to avoid false positives.
- **Persistence:** Client-side `localStorage` for theme preference only.

### Notable bug fixes caught during testing

1. **Budget false positives:** Words like *customers*, *members*, and *orders* previously matched `rs` without word boundaries. Now matched with `\b(?:rs\.?|inr|usd)\b`.
2. **Deadline false positives:** The word *maybe* previously matched the month pattern `may[a-z]*`. Now restricted to exact month names and abbreviations.
3. **Apostrophe mismatch:** Typing `we'll see` with a straight apostrophe was previously missed because the hedge list only checked curly `we’ll see`. Both forms now match cleanly.

---

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Round 3 Roadmap (Three Major Improvements)

1. **Hybrid AI + Rule-Based Analysis:** Add an optional server-proxied LLM review to detect subtle ambiguity, contradictions, and domain-specific gaps beyond regex rules, keeping the instant rule-based score as a baseline.
2. **Interactive Client Reply Link & Exports:** Generate a shareable read-only link where clients answer missing questions directly—updating the brief and clarity score automatically—plus PDF/WhatsApp/email exports.
3. **Saved Brief History & Version Tracking:** Persist projects with V1 → V2 → V3 snapshots so freelancers can track clarity improvements over time and reuse proven question templates.
