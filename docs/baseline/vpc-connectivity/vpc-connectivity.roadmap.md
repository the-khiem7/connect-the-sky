---
baseline_schema: "3.1.0"
pack: "vpc-connectivity"
document: "roadmap"
status: "active"
updated: "2026-12-09"
code_ref: "uncommitted"
---

# vpc-connectivity - Roadmap

## Status

| Phase | Subject | Depends on | Status |
|---|---|---|---|
| VPC-P1 | Discover and pick the angle | - | complete |
| VPC-P2 | Word outline | VPC-P1 | complete |
| VPC-P3 | Visual and motion outline, storyboard | VPC-P2 | in progress |
| VPC-P4 | Build with the FCAJ theme | VPC-P3 | planned |
| VPC-P5 | Live check | VPC-P4 | planned |

## Next action

- Run the visual and motion outline for the 29 slides of the accepted outline: read `references/storyline/outline-visual.md` of the `slide-motions` skill, fill the metaphor table, the visual outline and the build guideline in `content/outline.md` following VPC-D7 (architecture diagrams with official AWS icons, drawn then zoomed into; isometric Nitro server; everyday images only in the openers), VPC-D9 (rounded-tile recaps) and the FCAJ theme.
- Then the low-fidelity storyboard snapshotted per slide. The presenter asked to see the final result and give feedback after it, so the agent carries on to the storyboard and the build without stopping at the visual outline, and presents the result for feedback.
- Commit continuously as checkpoints (VPC-D13).
- Before the build, read the Transit Gateway and cross-AZ data transfer prices for Asia Pacific (Singapore) (VPC-D3) and fill slides 25 and 27.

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
- Acceptance: motion explains the peering mesh against the transit hub; the presenter approves the storyboard.

## VPC-P4: Phase 4 - Build with the FCAJ theme

- Deliver: `slide/index.html` with `slide/assets/fcaj/`, the script in `content/outline.md`, closing slide with the presenter's GitHub and LinkedIn QR codes.
- Acceptance: `npx hyperframes check --json` clean; `snapshot --at` per slide matches the FCAJ sample decks; both QR codes decode to their URLs.

## VPC-P5: Phase 5 - Live check

- Deliver: observations from a live `present`.
- Acceptance: motion plays live; QR codes scanned from a phone; the deck plays with the network off using the local GSAP copy.
