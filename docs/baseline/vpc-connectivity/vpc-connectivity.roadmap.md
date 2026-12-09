---
baseline_schema: "3.1.0"
pack: "vpc-connectivity"
document: "roadmap"
status: "active"
updated: "2026-12-10"
code_ref: "574f105"
---

# vpc-connectivity - Roadmap

## Status

| Phase | Subject | Depends on | Status |
|---|---|---|---|
| VPC-P1 | Discover and pick the angle | - | complete |
| VPC-P2 | Word outline | VPC-P1 | complete |
| VPC-P3 | Visual and motion outline, storyboard | VPC-P2 | complete |
| VPC-P4 | Build with the FCAJ theme | VPC-P3 | in progress |
| VPC-P6 | Presenter feedback round 2 | VPC-P4 | in progress |
| VPC-P5 | Live check | VPC-P6 | planned |

## Next action

- Show the presenter the rebuilt deck (`npm run present`, http://localhost:3104) and collect round 3 feedback; every slide of round 2 is built and committed.
- Items the presenter must rule on: the shortened titles (outline round 3 in `content/outline.md`); the slide 18 footer bleed (VPC-Q5); the slide 27 claim (round 2); the cover name and event line; keeping slide 11 (VPC-Q1); VPC borders green against the purple official VPC group icon.
- After feedback: the English script in `content/outline.md` and the Vietnamese speaker script `speaker/script.vi.md`; then the live check (VPC-P5).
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
- Not verified: clicking through in a browser, a phone scan of the QR codes. Live motion added in VPC-P6.
- Acceptance: `npx hyperframes check --json` clean; `snapshot --at` per slide matches the FCAJ sample decks; both QR codes decode to their URLs.

## VPC-P6: Phase 6 - Presenter feedback round 2

- Deliver: live playthrough and ambient loops; shorter fragment steps (VPC-D18); header, title and spacing rules (VPC-D17); alignment fixes and the layout audit (VPC-D19); isometric scenes (VPC-D15); keynote recap boards (VPC-D16).
- Runs as: VPC-D14 - agents iso1 (kit and slides 3-5, the style sample, reviewed by the orchestrator before the others started), recap (6, 12, 17, 20, 26), fix (1, 2, 7, 9, 10, 11, 16, 18, 19, 21, 25, 27, 28, 29), iso2 (8, 13, 14), iso3 (15, 22, 23, 24).
- Status: in progress; every slide built and committed 2026-12-10 (iso2 after one polish pass: soft scene edges, 44 px labels, slide 13 scaled up); waiting for the presenter's review.
- Evidence, 2026-12-10: `scripts/live-probe.mjs` against `present` showed entrances ramping and fragment steps moving at 0.12 s and at rest by 1.6 s, and the three ambient loops changing value; full-deck `check --json` ok with only the deck-exempt warnings; `scripts/layout-audit.mjs` clean of title, head-gap and foot findings on every agent preview except the Nitro scene's real bleed on slide 18; each agent's fragment snapshots viewed by the agent, contact sheets of slides 3-5, 8, 13, 15, 22, 23 and the slide 6 board viewed by the orchestrator.
- Full deck after the last commit, 2026-12-10: 29 slides, 254.4 s; `check --json` ok, deck-exempt warnings only; layout audit with no title or head-gap finding and one footer finding (VPC-Q5); live probe with steps moving at 0.12 s and the hub ping rings running.
- Not verified: the whole deck clicked through live after the rebuild; going backwards; the ping rings on slides 22-24 live.
- Acceptance: the presenter reviews the rebuilt deck.

## VPC-P5: Phase 5 - Live check

- Deliver: observations from a live `present`.
- Acceptance: motion plays live; QR codes scanned from a phone; the deck plays with the network off using the local GSAP copy.
