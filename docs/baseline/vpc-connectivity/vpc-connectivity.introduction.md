---
baseline_schema: "3.1.0"
pack: "vpc-connectivity"
document: "introduction"
status: "active"
updated: "2026-12-12"
code_ref: "b587d4a"
---

# vpc-connectivity - Introduction

## Scope

The presenter's section at FCAJ x FPT University Cloud Mastery, event day "CloudOps - Enterprise In Action": a talk of about 43 minutes (about 30 until outline round 4, VPC-D26; 43 since the bank network slides, VPC-D32) on VPC Peering and AWS Transit Gateway for bootcamp students learning AWS, built as a HyperFrames deck with the `slide-motions` skill and its FCAJ theme. The section title comes out of the discover phase. This repository is also the benchmark of the `slide-motions` storyline phases on a real talk; what concerns the skill is recorded in that skill's own repository, not here.

## Target

- The audience leaves able to look at a diagram of N VPCs, pick VPC Peering or Transit Gateway, and explain why: connection count, transitive routing, cost.
- A deck in which every slide is titled by an assertion, motion explains the peering mesh against the transit hub, the FCAJ theme matches the sample decks, `npx hyperframes check --json` is clean and `present` plays live.

## Current truth

| Claim | Status |
|---|---|
| Repository created with `git init`, branch `main`, no remote | implemented 2026-12-09 |
| Layout is the one-talk flat form of `slide-motions`: `content/outline.md`, `slide/index.html`, `slide/assets/fcaj/`; no cover thumbnail, no homepage | implemented 2026-12-09: `slide/src/` fragments assembled into `slide/index.html` by `scripts/assemble.mjs`; since 2026-12-10 each slide's holds and length are measured from its beats by `scripts/derive-holds.mjs` (VPC-D20) |
| `content/outline.md` holds the header, the intake answers, the facts, misconceptions and scenarios of the discover phase, and the verified figures with source links | implemented 2026-12-09 |
| Prices on the slides are valid for Asia Pacific (Singapore), printed next to each price (VPC-D3) | implemented 2026-12-09: `content/research/pricing-singapore.md`, Price List API, effective 2026-12-01 |
| Story angle and section title "VPC Peering & Transit Gateway: Connecting the Sky" (VPC-D12) | decided 2026-12-09 |
| Word outline | round 1 accepted 2026-12-09, 29 slides; rounds 2 (slide 27 claim) and 3 (shortened titles) accepted 2026-12-10; round 4 (SkyBank team accounts, 37 slides, VPC-D24) accepted 2026-12-10; round 5 (senior banker review, VPC-P10) built and approved by the presenter 2026-12-11: 39 slides, 187.875 s; round 6 copies the ten one-line titles of the built slides into the outline (VPC-D35) |
| Built deck: 29 slides, `check --json` ok, `present` serving every asset, QR codes decoded to the presenter URLs | implemented 2026-12-09; reviewed by the presenter 2026-12-10 and rebuilt (VPC-P6): live playthrough with faster steps, isometric scenes, keynote recap boards, header that follows the content, layout audit; since 2026-12-10 holds measured from beats (VPC-D20) and an ambient loop on 28 slides (VPC-D23) |
| Slide 27 claim is "Peering costs less in dollars; the hub pays back in effort as VPCs grow" | changed by the agent after the Singapore prices, accepted by the presenter 2026-12-10 (VPC-D22) |
| Speaker scripts: English in `content/speaker/script.en.md`, ignored by git (VPC-D40), and in every slide's presenter notes (VPC-D6); Vietnamese in `content/speaker/script.vi.md`, ignored by git (VPC-D38, VPC-D39), spoken style with everyday examples for two presenters, Luc slides 1 to 24 and Khiem 25 to 39 (VPC-D36, VPC-D37); one line per click | implemented 2026-12-11 (VPC-P11), split for two presenters 2026-12-12 (VPC-P12); not yet rehearsed against a timer |
| The official HyperFrames skills `hyperframes`, `slideshow`, `hyperframes-cli`, `hyperframes-registry` are in `.claude/skills` (VPC-D10) | implemented 2026-12-09; the installed copies name CLI 0.10.17, newer than the v0.9.41 the `slide-motions` skill was verified against; `slideshow/SKILL.md` and `hyperframes/SKILL.md` read in full |

## Constraints

- Every number on a slide comes from vendor documentation with a link carrying a text fragment; an unverified figure is built as a visibly labelled placeholder.
- No customer or employer internal data on a slide: scenarios are illustrative unless the presenter supplies a story cleared for a public audience.
- Commits stay local, made continuously with `commit-composer-max` as checkpoints (VPC-D13); never pushed.
