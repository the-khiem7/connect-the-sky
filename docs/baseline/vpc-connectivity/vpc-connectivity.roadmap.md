---
baseline_schema: "3.1.0"
pack: "vpc-connectivity"
document: "roadmap"
status: "active"
updated: "2026-12-12"
code_ref: "b587d4a"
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
| VPC-P7 | Click timing rework | VPC-P6 | complete |
| VPC-P8 | Ambient loops on every slide | VPC-P7 | complete |
| VPC-P9 | Storyline round 4: SkyBank team accounts | VPC-P8 | built; extended by VPC-P10 |
| VPC-P10 | Senior banker review round | VPC-P9 | complete |
| VPC-P11 | Speaker scripts | VPC-P10 | complete |
| VPC-P12 | Two-presenter Vietnamese script | VPC-P11 | complete |
| VPC-P5 | Live check | VPC-P12 | planned |

## Next action

- The presenter approved the 39-slide deck on 2026-12-11 (VPC-P10); the speaker scripts are written (VPC-P11), and the Vietnamese one is split for two presenters, Luc slides 1 to 24 and Khiem 25 to 39 (VPC-P12, VPC-D36). Now: Luc and Khiem rehearse with `content/speaker/script.vi.md` against a timer, the handover at slide 24 included, and in presenter mode (`npm run present`, press P) and reports slides that run long or read badly; after any slide edit: `node scripts/derive-holds.mjs`, `node scripts/timing-audit.mjs`, `node scripts/layout-audit.mjs --deck slide`, `node scripts/click-walk.mjs --budget 5` and with `--audience` (VPC-D20).
- Open with the presenter: VPC-Q11 (second presenter on the cover and closing slide), VPC-Q10 (export the README slide images now that the deck is approved), VPC-Q7 (loop packets, slides 4 and 5).
- Then the live check (VPC-P5).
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

## VPC-P8: Phase 8 - Ambient loops on every slide

- Deliver: VPC-D23, loops in `slide/src/NN.live.js` for 28 slides; the deck's isometric kit replaced by the skill's theme-neutral copy with the FCAJ values in `scripts/iso-theme.mjs`.
- Runs as: VPC-D14 - three Sonnet agents on slides 01-10, 11-20 and 21-29, each in its own preview; the orchestrator swapped the kit and re-ran the gates.
- Status: complete 2026-12-10; waiting for the presenter's review.
- Evidence, full deck 2026-12-10: `derive-holds.mjs` 0 holds changed (29 slides, 132.75 s, 84 holds); `timing-audit.mjs` no finding; `check --json` ok with the deck-exempt warnings only; `click-walk.mjs` 85 next and 29 prev presses resting, 0 failures, slowest 2.28 s, the same with `--audience`; `live-probe.mjs` saw every loop target change value; the ten generators with the new kit wrote byte-identical scenes; screenshots of the presented slides 1, 5, 11, 24 and 29 viewed by the orchestrator.
- Not verified: the loops of the other slides by eye, notably whether the slide 4 and 5 loop packets crowd the timeline packet during its beat; a phone; the network off.
- Acceptance: the presenter reviews the loops in the presented deck.

## VPC-P12: Phase 12 - Two-presenter Vietnamese script

- Deliver: `content/speaker/script.vi.md` rewritten in spoken Vietnamese with everyday examples (VPC-D37), a speaker on every slide, Luc for slides 1 to 24 and Khiem for 25 to 39, a handover line at the end of slide 24 and a bridge from the peering mesh to the hub at the start of slide 25 (VPC-D36); the previous single-presenter text kept as `speaker/script.vi.2026-12-11.md`, outside git; the Presenters rows of `content/outline.md`.
- Input: the presenter's request of 2026-12-12 (`request.md` in the skill repository).
- Status: complete 2026-12-12.
- Evidence, 2026-12-12: 39 sections, the step count of each equal to its slide's hold count; about 3,700 words for Luc and 2,400 for Khiem.
- Not verified: the spoken length against a timer (the plan says about 28 and 18 minutes); the English script and the presenter notes keep one voice and no everyday examples.
- Acceptance: Luc and Khiem rehearse with the script and accept it.

## VPC-P11: Phase 11 - Speaker scripts

- Deliver: the English script in `content/speaker/script.en.md` (moved out of `content/outline.md` the same day, VPC-D6), one section per slide with one line for the entry state and one per click, matched to `slide/src/NN.holds.json`; the same text in each slide's presenter notes (`slide/src/NN.json` `notes`, VPC-D6); the Vietnamese speaker script `speaker/script.vi.md`, ignored by git, slide by slide from the English one (VPC-D11); the ten one-line titles copied into the outline (VPC-D35).
- Input: the presenter's approval of the deck and request for the speaker script, 2026-12-11.
- Status: complete 2026-12-11.
- Evidence, 2026-12-11: 39 script sections, each step count equal to the slide's hold count; `assemble.mjs` 39 slides, 187.875 s; `timing-audit.mjs` no finding; `check --json` ok with the deck-exempt warnings only; the new notes found in the island of `slide/index.html`; `git check-ignore` confirms `speaker/script.vi.md` is ignored. The closing line keeps no slogan (VPC-D34).
- Not verified: the spoken length of each slide against a timer (the minutes are estimates from the word outline); how presenter mode lays out the line breaks inside a note.
- Acceptance: the presenter rehearses with the script and accepts it.

## VPC-P10: Phase 10 - Senior banker review round

- Deliver: the review of a senior banker (`.requirement/6.senior-banking-feedback.md` in the skill repository) checked against AWS documentation and applied: slide 25 attachment icons (VPC-D33); new slides 32 and 33 on one account per edge and one inspection VPC (VPC-D32); the bank reason to skip peering on slides 23 and 37 (VPC-D31); the thank-you closing line (VPC-D34); slides 32 to 37 renumbered 34 to 39; outline round 5 in `content/outline.md`.
- Input: the presenter's answers AS1 to AS6 of 2026-12-11.
- Status: complete; the presenter approved the deck as built on 2026-12-11, titles included (VPC-D35).
- Evidence, full deck 2026-12-11: 39 slides, 187.875 s; every generator of the new and renamed slides reproduces its output; `derive-holds.mjs` 0 changed; `timing-audit.mjs` no finding; `layout-audit.mjs --deck slide` only the known head-gap on slide 12; `check --json` ok with the deck-exempt warnings only; `click-walk.mjs --budget 5` 125 next and 39 prev presses rested, 0 failures, slowest 2.32 s (slide 22 hold 1), the same with `--audience`; `live-probe.mjs` shows live motion; every hold of slides 25, 32, 33, 37 and 39 screenshotted and looked at.
- Not verified: the README slide images, which still show the 37-slide deck; a phone; the network off; the per-edge account split beyond one banker's account of it.
- Acceptance: the presenter clicks through slides 25, 32, 33, 37 and 39 and accepts them.

## VPC-P9: Phase 9 - Storyline round 4: SkyBank team accounts

- Deliver: outline round 4 in `content/outline.md` (VPC-D24 to VPC-D29): a bank whose teams each own an account; new slides 2, 5, 11, 12, 16, 29, 30, 31, 36; Nitro inside the peering part (VPC-D25); about 40 minutes, 37 slides (VPC-D26); egress and hybrid at the hub (VPC-D27); Q&A slide (VPC-D28); the facts for the new slides in `content/research/storyline-round4.md`; then the rebuilt deck.
- Input: the presenter's requirement on story telling with screenshots of slides 3, 4, 5, 8 and 9, and the answers of 2026-12-10.
- Status: outline round 4 accepted by the presenter 2026-12-10, with the RAM share as one beat (VPC-D30); deck rebuilt 2026-12-10, waiting for the presenter to click through.
- Evidence, full deck 2026-12-10: 37 slides, 174.25 s, 115 holds; every slide generator reproduces its committed output; `derive-holds.mjs` 0 changed; `timing-audit.mjs` no finding (after fixing a long entry on slide 22 and a near-empty entry on slide 25); `check --json` ok with the deck-exempt warnings only; layout audit with one head-gap on the last hold of slide 12, kept because the server must match slide 13, plus near-miss alignments; `click-walk.mjs --budget 5` every hold reached with no replay on both tabs; a screenshot of the iframe at every hold looked at.
- Not verified: `click-walk.mjs` at the default 3 s budget, which failed on different slides in each of three runs while other processes loaded the machine; the titles of slides 5, 7, 11, 13, 16, 18, 29, 31, 33 and 35 shortened to fit one line and not yet copied into `content/outline.md`; the speaker scripts; a phone; the network off.
- Acceptance: the presenter accepts round 4; the rebuilt deck passes every gate of VPC-D20 and the presenter clicks through it.

## VPC-P7: Phase 7 - Click timing rework

- Deliver: holds measured from beats (VPC-D20); every slide split into one beat per click; the timing audit and the click walk.
- Runs as: VPC-D14 - the orchestrator changed `scripts/assemble.mjs` and wrote `scripts/derive-holds.mjs`, `scripts/timing-audit.mjs` and `scripts/click-walk.mjs`; four Sonnet agents split slides 02-07, 08-13, 14-21 and 22-28 into beats, each in its own preview under `slide/.work/`.
- Status: complete 2026-12-10; waiting for the presenter's review.
- Evidence, full deck 2026-12-10: 29 slides, 132.75 s, 84 holds; `derive-holds.mjs` stable on the second pass; `timing-audit.mjs` no finding; `check --json` ok with the deck-exempt warnings only; layout audit with the slide 11 align-x offset and the accepted slide 18 foot finding (VPC-D21) as its only findings worth review; `click-walk.mjs` 85 next and 29 prev presses resting, 0 failures, slowest press 2.34 s (slide 15 entry), the same with `--audience`.
- Not verified: the speaker script against the new holds; the slide 18 pulse loop on screen; a phone; the network off.
- Acceptance: the presenter clicks through the deck without a blank arrival, a frozen motion or a skipped motion.

## VPC-P5: Phase 5 - Live check

- Deliver: observations from a live `present`.
- Acceptance: motion plays live; QR codes scanned from a phone; the deck plays with the network off using the local GSAP copy.
