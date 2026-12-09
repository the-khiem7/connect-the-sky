# Build brief for the slide agents

Shared rules for every agent building slides of "VPC Peering & Transit Gateway: Connecting the Sky". The section "Round 2" below overrides any older line it contradicts. Read this file, then `content/outline.md` sections "Audience rules", "Word outline", "Metaphor table", "Visual outline", "Build guideline" and "Verified figures", then `slide/assets/deck.css` and `scripts/assemble.mjs`.

## Round 2 (presenter feedback, overrides older lines)

### Header and spacing

- The header is not fixed in place. Body top follows the title's line count: set `"titleLines": 1` or `2` in `NN.json` (body top 190 px under one line, 240 px under two, body bottom 950 px). A dense slide may add `"density": "dense"` (header 12 px higher, body top 172 / 224 px), `"footLow": true` (footer 16 px lower, body bottom 976 px) or `"bodyTop": <px>`. Use the room: content starts 24 to 60 px under the title, no empty band.
- `scripts/layout-audit.mjs` reports the real title line count, an uneven last line, the title-to-content gap, content in the footer, and near-miss alignments. Run it on your preview (see Preview) and clear every `title`, `head-gap` and `foot` finding.

### Titles

- One line is best: at 64 px about 46 characters fit. Otherwise two even lines (the theme sets `text-wrap: balance`; the audit flags a last line under 60 percent of the longest). Never a full line plus one or two words.
- You may reword a title to get there, keeping its claim (same subject, same verb, same fact). Prefer cutting words over a new phrasing. List every changed title in your report as old -> new.
- Opener, cover and closing lines (`freeLayout`) follow the same rule: balanced lines, no word alone on a line.

### Alignment

- Elements meant to share a centre line (an icon and the chips or caption under it, a row of boxes, a label and its arrow) share it to the pixel: compute positions from the same centre value instead of eyeballing. The audit's `align-x` / `align-y` lines are places to check in the snapshot, not verdicts; fix the real ones and say which you left on purpose.

### Motion timing

- A beat (the tweens between two fragments) lands within about 1.0 s of its first tween; an entrance within about 1.4 s. The presented deck skips idle time and plays steps at 1.5x, so long gaps cost nothing, but long tweens are waited out.
- Ambient loops live in `NN.live.js` (runs only in the presented deck, after the slide script): in scope `S` and `forever` (9999). Use free tweens like `gsap.to(S + "-flow", { strokeDashoffset: -26, duration: 0.9, ease: "none", repeat: forever })` on properties the slide timeline never touches, on elements with class `amb` (hidden in stills) or on a layer the timeline already reveals. Example: `slide/src/14.live.js`.

### Isometric scenes (slides given an isometric brief only)

- Projection: true isometric, 30 degrees, as on the Nitro slide (`slide/src/18.html`): screen x = (x - y) * cos 30, screen y = (x + y) * sin 30 - z. Build with the shared kit `scripts/iso-kit.mjs` once it exists (read its header); generate your `NN.html` from `slide/src/NN.gen.mjs` so the geometry stays editable.
- A platform per AWS boundary: thin slabs (AWS Cloud, Region, VPC, subnet) stacked with a small lift; edges in the AWS group colours (Region teal `#00a4a6`, VPC `#7aa116`, public subnet `#7aa116`, private subnet `#00a4a6`, Transit Gateway `#8c4fff`), dark translucent tops, AZ as a dashed outline on the VPC top.
- Official AWS icons are never skewed or projected: they stand upright as billboards on a small base, unaltered (icon terms in `slide/assets/aws-icons/README.md`). Labels the audience reads are flat, upright, at least 40 px.
- Zoom-in: a camera group (`sNN-cam`) scaled and translated with `svgOrigin: "0 0"`; wrap any group that already carries a `transform` attribute in a parent `<g>` and move the parent (GSAP overwrites the attribute). Each fragment moves the camera to the part the presenter names; draw first, then zoom.
- Packets are orange spheres (`#ff9900` with a soft glow) moving along bridges and paths in the flow direction; blocked is `#ff5c5c`.

### Recap slides (06, 12, 17, 20, 26): Apple keynote summary

- One static colour background (`"background": { "css": "slate" }`), no gradient: the slide is text-heavy.
- A bento grid of 8 to 11 tiles of mixed sizes filling the body: one hero tile (2 x 2 cells) with the part's key visual, number tiles with one big figure (96 to 150 px, colour or gradient text) and a one-line caption, keyword tiles with a big word and a caption, icon tiles with one official icon. Tiles are rounded (radius 28 px) in a slightly lighter fill than the background, 20 px gutters, all aligned to one grid.
- Text sizes: figure or keyword at least 56 px, caption at least 30 px (recap captions are the one exception to 40 px).
- Every figure and keyword comes from that part's slides or from "Verified figures"; nothing new.
- Motion: tiles pop in grid order (opacity and scale 0.92 to 1, 0.06 s stagger), at rest at the first fragment.

## What you own

- Only `slide/src/NN.json`, `NN.html`, `NN.css`, `NN.js` for your slide numbers, and your preview folder `slide/.work/<agent>/`.
- Never edit `slide/index.html`, `slide/assets/**`, `scripts/**`, `content/**`, `docs/**`, `.claude/**`, another agent's slides, or any git state. No `git add`, `commit`, `stash`, `checkout` or `reset`.
- Need a shared style or a new asset? Put the style in your own `NN.css` (scoped) and report the need; the orchestrator decides whether it moves into `deck.css`.

## How a slide is made

- `NN.json`: keep `label`, `layout`, `kicker`, `background` as given. The title may be reworded only under "Titles" in Round 2. Set `duration` (seconds of timeline), `fragments` (local seconds inside the slide, ascending, each > 0 and < duration) and `notes` (one or two lines for the presenter, English).
- `NN.html`: the slide markup. For `content` and `recap` slides it goes inside `.fcaj-body` (x 96 to 1824; its top and bottom follow the header, see "Header and spacing" in Round 2; positions inside are relative to that box). For `cover`, `opener` and `closing` (`freeLayout: true`) it fills the 1920 x 1080 slide; keep clear of the footer (bottom 130 px). Replace the storyboard box entirely.
- `NN.css`: every selector starts with `#sNN` (the assembler rejects others). No CSS `transition` or `animation`: the runtime freezes them and content stays at its start state.
- `NN.js`: timeline body only. In scope: `tl` (the slide's paused GSAP timeline, local seconds) and `S` (`"#sNN"`). Use `tl.fromTo(...)` with absolute positions (the third argument), never `from` or `to` on something that has no explicit start state. Do not register the timeline, do not create other timelines, no timers, no `requestAnimationFrame`, no `Math.random` (seeks must be deterministic). The assembler already animates the background and the header (kicker 0.15 s, title 0.3 s).
- Ids: every element id starts with `sNN-`. SVG `<defs>` ids (gradients, markers, clipPaths, patterns) must start with `sNN-` too, and be defined inside your slide.

## Fragments and rest states

- Navigation seeks, it does not play. Entering a slide seeks to its first fragment; Next seeks to the next fragment. So each fragment time must show a finished, good-looking state.
- F1 is the opening rest state: the header and the first beat finished, around 1.2 to 1.6 s. Beat k's tweens run between fragment k-1 and fragment k and end by fragment k. Leave about 2 s between fragments; end the slide about 1.5 s after the last fragment.
- A slide with no beats has no fragments and is shown at its mid-point: everything must be at rest by then.
- Ambient loops (packets that keep moving) go in `NN.live.js` (see Round 2), not in the timeline.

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
node scripts/layout-audit.mjs --deck slide/.work/b1
npx hyperframes check slide/.work/b1 --json > /dev/null; node scripts/check-summary.mjs slide/.work/b1/.hyperframes/artifacts/checks
npx hyperframes snapshot slide/.work/b1 --at <times> --no-end --output slide/.work/b1/snaps
```

- In a preview deck your slides start at 0 in the order given, so compute snapshot times from the preview's own `data-start` values in `slide/.work/<agent>/index.html`.
- Snapshot every fragment time of every slide, then open the PNGs and look at them. Fix overlaps, overflow, text under 40 px, things not at rest.
- Clean for you means: assemble prints no problems; check has no error and no warning other than `composition_file_too_large`, `first_frame_empty`, `dead_stretch`, `film_silent`, `audio_none`.
- Do not run `hyperframes skills update`, `npx skills add`, `render`, `events`, or anything that sends data out. Ignore the "skills out of date" notice.

## Report back (keep it short)

1. Files written.
2. Per slide: duration, fragments, and one line on what each fragment shows.
3. Commands run and what you observed (check result, snapshot paths you looked at).
4. Anything you could not do, any shared style you needed, and any rule in this brief or in the `slide-motions` / `hyperframes` skills that blocked or slowed you.
