---
baseline_schema: "3.1.0"
pack: "vpc-connectivity"
document: "roadmap"
status: "active"
updated: "2026-12-09"
code_ref: "d560da8"
---

# vpc-connectivity - Roadmap

## Status

| Phase | Subject | Depends on | Status |
|---|---|---|---|
| VPC-P1 | Discover and pick the angle | - | complete |
| VPC-P2 | Word outline | VPC-P1 | complete |
| VPC-P3 | Visual and motion outline, storyboard | VPC-P2 | complete |
| VPC-P4 | Build with the FCAJ theme | VPC-P3 | in progress |
| VPC-P5 | Live check | VPC-P4 | planned |

## Next action

- Show the presenter the built deck (`npm run present` from the repository root, or the snapshots in `snapshots/final/`) and collect feedback; the presenter asked to give feedback after seeing the final result.
- Items the presenter must rule on: the slide 27 claim change (outline round 2 in `content/outline.md`); the cover name "Duy Khiem Nguyen" and event line; keeping the optional console walkthrough on slide 11 (VPC-Q1); VPC borders green against the purple official VPC group icon.
- Live motion: the skill folder `references/build/` was renamed `references/deck/` so the managed policy no longer blocks it, and `references/deck/live-motion.md` is readable (checked 2026-12-09). The deck is still seek-only; the presenter has not yet ruled on applying the live-motion method before feedback (agent recommendation: apply it now, so the presenter sees the deck as it will play).
- After feedback: apply it through the owning slide files in `slide/src/` and `node scripts/assemble.mjs`; then the English script in `content/outline.md` and the Vietnamese speaker script `speaker/script.vi.md`.
- Commit continuously as checkpoints (VPC-D13); only the orchestrator commits.

## VPC-P1: Phase 1 - Discover and pick the angle

- Deliver: intake answers, facts with sources, misconceptions, scenarios and a when-to-pick table in `content/outline.md`, section "Discovery"; two or three angles; the chosen angle and the section title in section "Angle".
- Status: complete 2026-12-09.
- Evidence: intake, facts with sources (including the Nitro System), misconceptions, scenarios and the when-to-pick table in `content/outline.md`, section "Discovery"; three angles proposed, merged by the presenter, and the title chosen (VPC-D12); visual direction redirected by the presenter after the first proposal (VPC-D7).
- Acceptance: the presenter picks an angle; every fact in "Discovery" has a row in "Verified figures".

## VPC-P2: Phase 2 - Word outline

- Deliver: key messages, audience rules, the word outline table and the outline rounds in `content/outline.md`.
- Status: complete 2026-12-09.
- Evidence: round 1 (29 slides, 30 minutes with the optional walkthrough, 28.5 without) accepted by the presenter in round 1: "this outline is good"; rounds counted: 1.
- Acceptance: every slide titled by a claim sentence; the titles read alone tell the talk; the presenter accepts a numbered round in so many words; the number of rounds is counted.

## VPC-P3: Phase 3 - Visual and motion outline, storyboard

- Deliver: metaphor table, visual outline, build guideline; a low-fidelity storyboard snapshotted per slide.
- Runs as: VPC-D14 (orchestrator plus Sonnet subagents).
- Status: complete 2026-12-09.
- Evidence: metaphor table, visual outline (29 rows) and build guideline in `content/outline.md`; storyboard generated from the visual outline and snapshotted per slide; reviewed by the orchestrator; build agents went straight to the final slides and the planned style sample of slide 3 was skipped (VPC-D14).
- Acceptance: motion explains the peering mesh against the transit hub; the orchestrator reviews the storyboard; the presenter reviews the built result ("let see the final result, i will have feedback after").

## VPC-P4: Phase 4 - Build with the FCAJ theme

- Deliver: `slide/index.html` with `slide/assets/fcaj/`, the script in `content/outline.md`, closing slide with the presenter's GitHub and LinkedIn QR codes.
- Runs as: VPC-D14; slides built as fragments in `slide/src/` and assembled into `slide/index.html` by the orchestrator.
- Status: in progress. Slides built by six Sonnet agents and assembled by the orchestrator 2026-12-09; script and speaker script not written.
- Evidence, 2026-12-09: `npx hyperframes check slide --json` ok with only the deck-exempt warnings; every slide snapshotted at its last fragment and viewed (`snapshots/final/`), slide 21 station position fixed after it; `present` on port 3104 answered 200 for the page and every theme, vendor, icon, font and logo asset; both QR codes decoded with zxing-cpp to the presenter URLs (by the B6 agent); Singapore prices from `content/research/pricing-singapore.md`.
- Not verified: clicking through in a browser, live motion, a phone scan of the QR codes.
- Acceptance: `npx hyperframes check --json` clean; `snapshot --at` per slide matches the FCAJ sample decks; both QR codes decode to their URLs.

## VPC-P5: Phase 5 - Live check

- Deliver: observations from a live `present`.
- Acceptance: motion plays live; QR codes scanned from a phone; the deck plays with the network off using the local GSAP copy.
