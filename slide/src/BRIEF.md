# Build brief for the slide agents

Shared rules for every agent building slides of "VPC Peering & Transit Gateway: Connecting the Sky". Read this file, then `content/outline.md` sections "Audience rules", "Word outline", "Metaphor table", "Visual outline", "Build guideline" and "Verified figures", then `slide/assets/deck.css` and `scripts/assemble.mjs`.

## What you own

- Only `slide/src/NN.json`, `NN.html`, `NN.css`, `NN.js` for your slide numbers, and your preview folder `slide/.work/<agent>/`.
- Never edit `slide/index.html`, `slide/assets/**`, `scripts/**`, `content/**`, `docs/**`, `.claude/**`, another agent's slides, or any git state. No `git add`, `commit`, `stash`, `checkout` or `reset`.
- Need a shared style or a new asset? Put the style in your own `NN.css` (scoped) and report the need; the orchestrator decides whether it moves into `deck.css`.

## How a slide is made

- `NN.json`: keep `label`, `layout`, `kicker`, `title`, `background` as given (the title is the accepted claim; do not reword it). Set `duration` (seconds of timeline), `fragments` (local seconds inside the slide, ascending, each > 0 and < duration) and `notes` (one or two lines for the presenter, English).
- `NN.html`: the slide markup. For `content` and `recap` slides it goes inside `.fcaj-body` (x 96 to 1824, y 250 to 950, so 1728 x 700 px; positions inside are relative to that box). For `cover`, `opener` and `closing` (`freeLayout: true`) it fills the 1920 x 1080 slide; keep clear of the footer (bottom 130 px). Replace the storyboard box entirely.
- `NN.css`: every selector starts with `#sNN` (the assembler rejects others). No CSS `transition` or `animation`: the runtime freezes them and content stays at its start state.
- `NN.js`: timeline body only. In scope: `tl` (the slide's paused GSAP timeline, local seconds) and `S` (`"#sNN"`). Use `tl.fromTo(...)` with absolute positions (the third argument), never `from` or `to` on something that has no explicit start state. Do not register the timeline, do not create other timelines, no timers, no `requestAnimationFrame`, no `Math.random` (seeks must be deterministic). The assembler already animates the background and the header (kicker 0.15 s, title 0.3 s).
- Ids: every element id starts with `sNN-`. SVG `<defs>` ids (gradients, markers, clipPaths, patterns) must start with `sNN-` too, and be defined inside your slide.

## Fragments and rest states

- Navigation seeks, it does not play. Entering a slide seeks to its first fragment; Next seeks to the next fragment. So each fragment time must show a finished, good-looking state.
- F1 is the opening rest state: the header and the first beat finished, around 1.2 to 1.6 s. Beat k's tweens run between fragment k-1 and fragment k and end by fragment k. Leave about 2 s between fragments; end the slide about 1.5 s after the last fragment.
- A slide with no beats has no fragments and is shown at its mid-point: everything must be at rest by then.
- Ambient loops (packets that keep moving) are built as finite repeated tweens after the last fragment, e.g. `tl.fromTo(dot, {...}, {..., repeat: 3}, lastFragment)`, and must not hide anything the presenter talks about.

## Visual language

- AWS architecture diagram style: group boxes (`.sm-group`) with the official group icon in the top-left corner; service and resource icons from `assets/aws-icons/` as `<img src="assets/aws-icons/<file>.svg">` (do not inline them, do not recolour, crop or alter them; see `slide/assets/aws-icons/README.md`). Availability Zones are dashed boxes (AWS ships no AZ icon).
- Colours: VPC border `#7aa116`, Transit Gateway `#8c4fff`, packets `#ff9900`, blocked `#ff5c5c`, allowed `#3ddc84`, secondary text `#cbd5f5`, white text. Font is Arimo from the theme.
- Draw, then zoom: a diagram enters part by part as the presenter names each part; then the camera scales a wrapper (`transform: scale` with a `transform-origin` on the part) into the part that carries the claim, revealing its text. Packets move along paths in the direction of the flow. Line drawing: SVG `stroke-dasharray`/`stroke-dashoffset` with `fromTo`.
- Everyday illustrations (slides 2, 7, 21 only): flat line art drawn in inline SVG, white and FCAJ colours, no stock photos, no external images.
- Recap tiles: `.sm-tiles` and `.sm-tile` from `deck.css`; one simple inline-SVG drawing or one official icon per tile, a short head line and one sub line.
- Text the audience reads is at least 40 px (labels inside diagrams too; icon captions may go to 32 px only when they repeat a label said aloud). Keep text off the bright band of aurora backgrounds. Nothing may overflow the slide or overlap the header or footer.
- All slide text in English, ASCII hyphen only (no en or em dash). Numbers come only from "Verified figures" in `content/outline.md` or `content/research/pricing-singapore.md`; never from memory.

## Preview and verify (run from the repository root `C:\.repos\Personal\the-khiem7\cloudmastery`)

```sh
node scripts/assemble.mjs --only 03,04 --out slide/.work/b1
npx hyperframes check slide/.work/b1 --json > /dev/null; node scripts/check-summary.mjs slide/.work/b1/.hyperframes/artifacts/checks
npx hyperframes snapshot slide/.work/b1 --at <times> --no-end --output slide/.work/b1/snaps
```

- In a preview deck your slides start at 0 in the order given, so compute snapshot times from the preview's own `data-start` values in `slide/.work/<agent>/index.html`.
- Snapshot every fragment time of every slide, then open the PNGs and look at them. Fix overlaps, overflow, text under 40 px, things not at rest.
- Clean for you means: assemble prints no problems; check has no error and no warning other than `composition_file_too_large`, `first_frame_empty`, `dead_stretch`, `film_silent`, `audio_none`.
- Do not run `hyperframes skills update`, `npx skills add`, `render`, `events`, or anything that sends data out. Ignore the "skills out of date" notice.
- Some files of the `slide-motions` skill under `references/build/` are blocked by permission settings; do not try to read them another way.

## Report back (keep it short)

1. Files written.
2. Per slide: duration, fragments, and one line on what each fragment shows.
3. Commands run and what you observed (check result, snapshot paths you looked at).
4. Anything you could not do, any shared style you needed, and any rule in this brief or in the `slide-motions` / `hyperframes` skills that blocked or slowed you.
