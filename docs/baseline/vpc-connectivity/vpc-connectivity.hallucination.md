---
baseline_schema: "3.1.0"
pack: "vpc-connectivity"
document: "hallucination"
status: "active"
updated: "2026-12-12"
code_ref: "b587d4a"
---

# vpc-connectivity - Decisions and Open Questions

## Entry index

| ID | About | Status | Related |
|---|---|---|---|
| VPC-D1 | Slides in English, spoken script in Vietnamese | decided | - |
| VPC-D2 | No live demo in the talk | decided | VPC-Q1 |
| VPC-D3 | Prices on the slides quote Asia Pacific (Singapore) | decided | VPC-Q2 |
| VPC-D4 | Every file in the repository is written in English | decided | VPC-D1, VPC-Q3 |
| VPC-D5 | Talk order: basics, then VPC Peering, then Transit Gateway | decided | - |
| VPC-D6 | English script in its own file under `content/speaker/`, beside the Vietnamese one | decided; changed in place 2026-12-11 | VPC-D1, VPC-D4, VPC-Q3, VPC-D11 |
| VPC-D7 | Visual direction: everyday examples to open, AWS architecture diagrams for the technical parts | decided; diagram style changed by VPC-D15; everyday openers reversed by VPC-D24 | VPC-D5, VPC-D15 |
| VPC-D8 | A small part on the Nitro card | decided; placement changed by VPC-D25 | VPC-D7, VPC-D25 |
| VPC-D9 | Part recap slides of rounded tiles, Apple keynote style | decided; three-tile form reversed by VPC-D16 | VPC-D7, VPC-D16 |
| VPC-D10 | Official HyperFrames skills installed project-scoped, `.claude/` ignored by git | decided | - |
| VPC-D11 | Speaker script in Vietnamese at `speaker/script.vi.md`, ignored by git | decided; location reversed by VPC-D38 | VPC-D6, VPC-Q4, VPC-D38 |
| VPC-D12 | Section title and merged story angle | decided; opening hook and arc changed by VPC-D24 | VPC-D5, VPC-D7, VPC-D24 |
| VPC-D13 | Commit continuously as checkpoints | decided | - |
| VPC-D14 | Build the deck with an orchestrator and Sonnet subagents | decided | VPC-D13, VPC-Q1 |
| VPC-D15 | Technical diagrams as isometric scenes with a camera zoom-in | decided | VPC-D7, VPC-D8 |
| VPC-D16 | Part recaps as keynote summary boards on a static background | decided | VPC-D9 |
| VPC-D17 | Header follows the content; titles on one line or two even lines | decided | VPC-D19 |
| VPC-D18 | Fragment steps skip idle time and play faster in the presented deck | decided | - |
| VPC-D19 | Layout and alignment check as its own stage after every build | decided | VPC-D17 |
| VPC-D20 | Holds measured from beats; timing audit after every build, click walk before review | decided | VPC-D14, VPC-D18, VPC-D19 |
| VPC-D21 | Slide 18 Nitro scene keeps its reach into the footer band | decided | VPC-Q5, VPC-D15, VPC-D17 |
| VPC-D22 | Slide 27 claim, cover, slide 11 and VPC border colour kept as built | decided | VPC-Q1, VPC-D2, VPC-D3 |
| VPC-D23 | Ambient loop on every slide that has something to move | decided | VPC-D18, VPC-D20 |
| VPC-D24 | Storyline round 4: a bank whose teams each own an AWS account | decided | VPC-D7, VPC-D12, VPC-Q6 |
| VPC-D25 | Nitro part moved into VPC Peering, opened by a zoom from the data center | decided | VPC-D8, VPC-D24 |
| VPC-D26 | Talk raised to about 40 minutes, no slide cut | decided; length and slide count changed by VPC-D32 | VPC-D2, VPC-D24 |
| VPC-D27 | Transit Gateway part adds centralized egress and the hybrid link | decided | VPC-D24, VPC-D30 |
| VPC-D28 | A Q&A slide with visuals before the closing slide | decided | VPC-D24 |
| VPC-D29 | Security group references across a transit gateway: round 1 claim disproven | decided | VPC-D3 |
| VPC-Q7 | Delay the slide 4 and 5 loop packets past the timeline packet | open | VPC-D23 |
| VPC-Q10 | When to export the README slide images again for the 39-slide deck | open | VPC-D32 |
| VPC-Q11 | Name the second presenter on the cover and the closing slide | open | VPC-D36 |
| VPC-D30 | AWS RAM share kept as one beat of the hub opener, no deep dive | decided; the no-account-setup part reversed by VPC-D32 | VPC-D27, VPC-Q8 |
| VPC-D31 | Peering stays the teaching base; the bank reason to skip it is given on slides 23 and 37 | decided | VPC-D24, VPC-D32 |
| VPC-D32 | Bank network part: one account per edge and one inspection VPC, firewalls named generically | decided | VPC-D26, VPC-D27, VPC-D30, VPC-D31 |
| VPC-D33 | Hub opener shows a Transit Gateway attachment in each team account | decided | VPC-D30 |
| VPC-D34 | Closing slide carries a thank-you line instead of the takeaway slogan | decided | VPC-D31 |
| VPC-D36 | Two presenters split the talk at the Transit Gateway part | decided | VPC-D11, VPC-D37 |
| VPC-D37 | The Vietnamese speaker script is spoken style with everyday examples | decided | VPC-D7, VPC-D11, VPC-D36 |
| VPC-D38 | Both speaker scripts live in `content/speaker/` | decided; git tracking of the Vietnamese one reversed by VPC-D39 | VPC-D6, VPC-D11, VPC-D37, VPC-D39 |
| VPC-D39 | The Vietnamese speaker script is git-ignored and never committed without its own approval | decided; extended to the English script by VPC-D40 | VPC-D11, VPC-D38, VPC-D40 |
| VPC-D40 | The English speaker script is git-ignored too | decided | VPC-D6, VPC-D39 |
| VPC-D35 | The ten slide titles keep their one-line wording, copied into the outline | decided | VPC-Q9, VPC-D24, VPC-D26 |

## Closed decisions

### VPC-D1: Slides in English, spoken script in Vietnamese

- Decision: slide text is English and keeps the AWS terms as the console names them; the script in `content/outline.md` is Vietnamese. Decided by the presenter, 2026-12-09.
- Why: the audience meets these terms in English in the console and the docs [agent]; the FCAJ theme font ships the Vietnamese subset, so either language renders [agent].
- Rejected: slides in Vietnamese with English terms kept - the presenter chose English slides [user].

### VPC-D2: No live demo in the talk

- Decision: the talk has no live AWS demo. Decided by the presenter, 2026-12-09.
- Why: the time is short [user].
- Rejected: a short screen recording of the console - the presenter chose no demo now and a mocked walkthrough only if time allows (VPC-Q1) [user].

### VPC-D3: Prices on the slides quote Asia Pacific (Singapore)

- Decision: every price on a slide is read for Asia Pacific (Singapore) from the AWS pricing page or the Price List API before the build, and the region is printed next to it. Closes VPC-Q2. Decided by the presenter, 2026-12-09.
- Why: Transit Gateway and cross-AZ data transfer prices differ per region [agent]; Singapore is the region the audience most likely uses from Vietnam [agent].
- What breaks if ignored: the slides quote the US East (Ohio) example from the pricing page, which is not what the audience pays.
- Rejected: US East (N. Virginia), the default of many bootcamp labs - the presenter chose Singapore [user].

### VPC-D4: Every file in the repository is written in English

- Decision: the content file, the pack and every other file in this repository are written in English. Decided by the presenter, 2026-12-09.
- Why: the presenter asked for the whole repository in English [user].
- What breaks if ignored: the content file mixes languages and the build reads Vietnamese text into an English deck.

### VPC-D5: Talk order - basics, then VPC Peering, then Transit Gateway

- Decision: the talk starts from the VPC basics the audience knows, moves to VPC Peering, and reaches Transit Gateway last; the story angle is built on this order. Decided by the presenter, 2026-12-09.
- Why: jumping straight to Transit Gateway would lose an audience that knows VPCs only from a developer's side [user].
- What breaks if ignored: the hub is shown before the audience has felt the limits of peering, so it answers a question nobody asked.

### VPC-D6: English script in its own file under `content/speaker/`, beside the Vietnamese one

- Decision: the English script lives in `content/speaker/script.en.md`, one section per slide, and is copied into the deck's speaker notes; the Vietnamese speaker script sits beside it (VPC-D38). Closes VPC-Q3. Decided by the presenter, 2026-12-09; file location changed by the presenter, 2026-12-11 (AW1, AW2).
- Why: the repository stays in one language (VPC-D4) while the presenter keeps a script to speak from [user]; the script belongs in a separate file, not in the outline that holds the agenda [user].
- Rejected: the script as section "Script" of `content/outline.md` - the presenter wants it apart from the outline and agenda [user]; `content/script.md` and `speaker/script.en.md` - the presenter chose `content/speaker/` [user].
- Rejected: the content-file script in Vietnamese as the one exception to VPC-D4 - the presenter chose English plus a separate Vietnamese speaker script [user].

### VPC-D7: Visual direction - everyday examples to open, AWS architecture diagrams for the technical parts

- Decision: everyday examples appear only in the opening, the story lead-in and the openers of each part; the technical parts are illustrated with AWS architecture diagrams using the official AWS service icons, drawn on screen and then zoomed into to reveal the text, in the manner of a tech product introduction video; the Nitro card is shown as an isometric hardware illustration. Decided by the presenter, 2026-12-09.
- Why: the topic is deeply technical, and a talk illustrated by everyday images from start to end loses the technical content [user]; an everyday example still pulls the audience into the story at the start [user].
- What breaks if ignored: the deck explains networking through harbours and spider webs and never shows the audience the diagrams they will meet in AWS.
- Rejected: one everyday metaphor carried through the whole talk (islands, bridges and a central harbour, or a spider web) - the presenter asked for technical diagrams in the technical parts [user].

### VPC-D8: A small part on the Nitro card

- Decision: the talk includes a small part on how AWS moved virtualization and VPC networking from host software onto dedicated hardware, the Nitro card. Decided by the presenter, 2026-12-09.
- Why: it shows the audience where VPC networking actually runs [user]; the Nitro Card for VPC encrypts traffic between supported instances in the same or peered VPCs but not through a transit gateway, which ties the hardware to the peering against hub choice [agent].
- What breaks if ignored: VPC stays an abstract box and the encryption difference between peering and Transit Gateway has no cause the audience can see.

### VPC-D9: Part recap slides of rounded tiles, Apple keynote style

- Decision: each part of the talk ends with a recap slide of rounded rectangles, each holding an illustration and a few words, in the style of Apple keynote events. Decided by the presenter, 2026-12-09.
- Why: the recap sums up what the part said before the next part starts [user].

### VPC-D10: Official HyperFrames skills installed project-scoped, `.claude/` ignored by git

- Decision: `hyperframes`, `slideshow`, `hyperframes-cli` and `hyperframes-registry` are installed into this repository's `.claude/skills` with `npx -y skills add heygen-com/hyperframes ... --agent claude-code -y`; `.claude/` and `.agents/` are in `.gitignore`. Decided by the presenter, 2026-12-09.
- Why: the `slide-motions` skill needs the official `slideshow` and `hyperframes` skills before the storyboard and the build, and none was installed on this machine [agent]; the presenter chose the project scope [user].
- What breaks if ignored: the deck is built from memory of the official guidance, and the vendor copies enter git.
- Rejected: the global scope - the presenter chose project [user].

### VPC-D11: Speaker script in Vietnamese at `speaker/script.vi.md`, ignored by git

- Decision: the speaker script is Vietnamese, lives at `speaker/script.vi.md`, and `speaker/` is in `.gitignore`; it is written after the storyboard is approved, slide by slide from the English script. Closes VPC-Q4. Decided by the presenter, 2026-12-09.
- Why: the presenter speaks Vietnamese on stage [agent], and the repository stays English (VPC-D4) [user].

### VPC-D12: Section title and merged story angle

- Decision: the section title is "VPC Peering & Transit Gateway: Connecting the Sky"; the story angle merges the three proposed angles into one arc: basics, VPC Peering, the limits of peering, the Nitro card, Transit Gateway, how to choose; details in `content/outline.md`, section "Angle". Decided by the presenter, 2026-12-09.
- Why: the presenter liked all three angles and asked for the talk to run from the basics into VPC Peering and then Transit Gateway (VPC-D5) [user]; the title follows the presenter's own wording [user].
- Rejected: angle A alone (scale pain, then the right tool), angle B alone (myth and correction), angle C alone (a growing company as case study) - the presenter asked for one merged arc [user]. Titles "From 2 VPCs to 20: When Peering Stops Scaling", "Bridges or a Hub? Connecting VPCs on AWS" and five variants of the sky wording - the presenter chose "Connecting the Sky" [user].

### VPC-D13: Commit continuously as checkpoints

- Decision: the agent commits locally after each meaningful step with `commit-composer-max`, without asking for each grouping, so git holds a checkpoint the work can be reversed to after an accident; never pushed. Decided by the presenter, 2026-12-09.
- Why: git acts as the checkpoint for reversing an accident [user].
- What breaks if ignored: a lost or overwritten file, such as the emptied `.gitignore` seen 2026-12-09, has no committed state to return to.
- Rejected: one commit per phase after the presenter approves each grouping - the presenter chose continuous commits [user].

### VPC-D14: Build the deck with an orchestrator and Sonnet subagents

- Decision: phases 3 and 4 run as a multi-agent operation: the main agent (Opus) orchestrates; subagents run Sonnet 5.5 at medium effort - 2 research agents (R1 Singapore prices and cost math, R2 official AWS Architecture Icons and their terms), 6 build agents owning slide ranges (B1 1-6, B2 7-12, B3 13-17, B4 18-20, B5 21-26, B6 27-29), 1 QA agent. Decided by the presenter, 2026-12-09.
- Why: the presenter asked for the operation planned with Sonnet subagents and the main agent as orchestrator, then approved the plan [user].
- How it runs: each build agent writes only its own fragments `slide/src/<NN>.*` with an id prefix per slide (`s<NN>-`) and its own preview port; the orchestrator alone assembles `slide/index.html`, commits, writes the pack and the content file; B1 builds slide 3 first as the diagram style sample the others follow; agents run lo-fi storyboard first, the orchestrator reviews it and decides VPC-Q1, then the same agents continue to hi-fi through messages [agent].
- What breaks if ignored: several agents editing one `index.html` overwrite each other; parallel commits race on one git index; duplicate SVG defs ids across slides break the rendering.
- Rejected: a Workflow script instead of agents driven one by one - the orchestrator needs to stop at the storyboard gate and resend fixes [agent].

### VPC-D15: Technical diagrams as isometric scenes with a camera zoom-in

- Decision: the technical diagrams (basics, peering, mesh, hub) are isometric scenes in the projection of the Nitro slide, with official AWS icons standing upright and unaltered, and a camera that zooms into the part the presenter names; built with the shared kit `scripts/iso-kit.mjs`. Decided by the presenter, 2026-12-10, after reviewing the built deck.
- Why: the isometric Nitro card and its zoom-in were the strongest visual of the first build [user]; one isometric world per part lets the camera carry the hand-off from slide to slide [agent].
- What breaks if ignored: flat diagrams sit beside one isometric slide and the deck reads as two styles.
- Rejected: flat AWS architecture diagrams with zoom (the first build under VPC-D7) - the presenter chose isometric after seeing both [user].
- Scope: slides 3, 4, 5, 8, 13, 14, 15, 22, 23, 24 and the Nitro slide 18; slides 9, 10, 11, 16, 19, 25, 27, 28 stay flat [agent].

### VPC-D16: Part recaps as keynote summary boards on a static background

- Decision: each part recap is a bento board of 8 to 11 rounded tiles of mixed sizes (a hero tile, big figures, keywords, official icons) on one static colour background (slate), captions at least 30 px. Decided by the presenter, 2026-12-10, with Apple's M1 summary board as the reference.
- Why: three tiles were too thin for a part [user]; the board is text-heavy, so a gradient background is replaced by a static colour [user].
- Rejected: three tiles per recap (VPC-D9 as first built) - the presenter asked for the keynote board [user].

### VPC-D17: Header follows the content; titles on one line or two even lines

- Decision: the header, body and footer of a slide move with its content density (title line count, dense content); a title is one line or two even lines, never a full line plus a lone word, reworded where needed while keeping the claim. Decided by the presenter, 2026-12-10.
- Why: the kicker and title took space the content needed [user]; a lone last word makes the title look messy and unorganised [user].
- Values: header top 44 px, body top 190 px under one title line and 240 px under two, one line holds about 46 characters at 64 px [agent].
- What breaks if ignored: content starts under an empty band or collides with a second title line.

### VPC-D18: Fragment steps skip idle time and play faster in the presented deck

- Decision: in the presented deck a fragment step jumps over the idle stretch before and after its tweens and plays at 1.5 times authored speed; entrances play at authored speed (deck.json `live`). Decided by the presenter's request to shorten the wait on slides with many fragments, 2026-12-10; the mechanism and the speeds are the agent's [agent].
- Why: the wait for each fragment of a multi-step slide was too long [user].
- What breaks if ignored: a presenter who presses Next waits out gaps of up to 2 s per beat.

### VPC-D19: Layout and alignment check as its own stage after every build

- Decision: after every build, `node scripts/layout-audit.mjs` runs on the deck or a preview, every title, head-gap and foot finding is cleared, and every alignment finding is looked at in the snapshot. Decided by the presenter, 2026-12-10.
- Why: elements meant to share a centre line were off by up to 26 px and only the presenter saw it [user].

### VPC-D20: Holds measured from beats; timing audit after every build, click walk before review

- Decision: each slide script marks one `beat(N)` per click and `scripts/derive-holds.mjs` measures the holds and the slide length into `slide/src/NN.holds.json`; `scripts/timing-audit.mjs` runs after every build and must show no midair, cut, empty, stale or fade finding; `scripts/click-walk.mjs` (with and without `--audience`) runs before the deck goes to the presenter; the orchestrator re-runs both before accepting a worker's slides. Decided by the presenter, 2026-12-10 (beats over re-typed fragments, and the click walk as an end-of-phase gate).
- Why: the presenter saw slides open blank, freeze mid-motion, change slide on a click meant to finish a motion, and stop on an emptied frame [user]. The cause was fragment times typed as a grid (1.5, 3.5, 5.5 s) apart from the tween times written by the agents: the timing audit measured 15 tweens across a hold and 43 tweens after the last hold, and no check compared them (`check` verifies only that fragments sit inside their slide; the layout audit and the live probe never looked at hold timing) [agent].
- What breaks if ignored: a hold inside a tween freezes the motion until the next click; motion after the last hold is never seen; a slide opens without its figure.
- Rejected: moving the typed fragments to match the current tweens - faster, but the next edit drifts them apart again; the presenter chose the beats [user].
- Lesson: the first click walk found that after Prev the next Next replayed the entered slide from 0, because the runtime also seeks the slide being left (to its start going back) and the live layer took it as current; fixed by ignoring seeks to a slide's edges. `check` reported slides 15/16 and 28/29 as overlapping once lengths were measured to the millisecond; lengths are now rounded up to eighths of a second. The runtime floors every seek to its 30 fps grid, so the 0.05 s hold pad must stay above one frame.

### VPC-D21: Slide 18 Nitro scene keeps its reach into the footer band

- Decision: the isometric server on slide 18 keeps reaching y 1010, 27 px into the footer band (top 983); the layout audit's foot finding on slide 18 is accepted. Decided by the presenter, 2026-12-10.
- Why: the presenter likes the overflow [user].
- Rejected: shrink or lift the scene to clear the footer - the agent's recommendation, the presenter kept the bleed [user].
- Closes VPC-Q5.

### VPC-D22: Built deck kept as is on the slide 27 claim, the cover, slide 11 and the VPC border colour

- Decision: keep the slide 27 claim "Peering costs less in dollars; the hub pays back in effort as VPCs grow" (outline round 2 accepted); keep the cover's presenter name and event line as built; keep slide 11, the console walkthrough of request, accept and route as a static HTML and CSS mock styled after Cloudscape, animated with GSAP; keep VPC borders green `#7aa116` beside the purple official VPC group icon. Decided by the presenter, 2026-12-10.
- Why: the presenter accepted the agent's recommendation to keep all four as built [user]. The slide 27 claim changed because Singapore prices show peering cheaper than Transit Gateway at 3 and at 10 VPCs (1,000 GB a month), so "the hub pays for itself" was false on the bill [agent]. The mock stays HTML and CSS because the deck must stay a HyperFrames composition, not a running React app [agent].
- Closes VPC-Q1.

### VPC-D23: An ambient loop on every slide that has something to move

- Decision: every slide with a visual that can carry motion gets an ambient loop in `NN.live.js` (28 of 29 slides; slide 16, a quote card and two chips, has none); the loops removed when the beats split slides 4, 5, 9, 11, 21 and 25 come back as loops; recaps, the cover, the cost and decision slides and the closing get one slow loop on their main visual; no text moves. Decided by the presenter, 2026-12-10.
- Why: the presenter wants the deck to keep moving while a slide is held [user].
- Rejected: bring back only the loops of slides 5 and 21 - the agent's recommendation; the presenter asked for loops on all possible slides [user].
- What breaks if ignored: a loop that shows before its line or panel is drawn, or that moves a property the slide timeline tweens, makes a hold flicker; each loop sits inside a group the timeline reveals, or a `gsap.ticker` copies the opacity of the element it rides on.

### VPC-D24: Storyline round 4 - SkyBank, a bank whose engineering teams each own an AWS account

- Decision: every example in the talk is one team of a fictional bank (Mobile App, Payments, Fraud, Lending, Data, a Network team, core banking on premises); the talk opens with the students' one-account lab against the bank's account per team; the everyday openers (two offices, skybridge, city with a central station) are dropped; new slides for CIDR, why not the public internet, security groups; the word and visual outline are rewritten as round 4 in `content/outline.md` and accepted before any slide is rebuilt. Decided by the presenter, 2026-12-10.
- Why: the two-building example felt forced, and "connect dev and prod" does not show why VPCs in different accounts exist; a company splits accounts by team so teams ship independently without conflicts [user]. A bank separates accounts for isolation and keeps a core system on premises, which motivates the hybrid part [user].
- Rejected: an online shop (Orders, Payment, Delivery) and a food delivery app - their services could live in one EKS cluster, so separate accounts look unmotivated [user]; keep the everyday openers - the presenter found them forced [user]; build straight from the agent's slide table without an outline round - the presenter chose the outline first [user].
- What breaks if ignored: a rebuild before the outline is accepted renumbers about 20 slides twice.
- Closes VPC-Q6: the slide 21 timeline trains go with the city opener.

### VPC-D25: The Nitro part sits inside VPC Peering, after "why not the public internet"

- Decision: the Nitro slides follow the slide on going over the internet, opened by an isometric zoom from an AWS data center to a hall, a row of racks, one rack and one server, then the Nitro Card for VPC; the Nitro recap folds into the peering recap. Decided by the presenter, 2026-12-10.
- Why: after the peering part, a jump to AWS server hardware broke the flow [user]; the question "how is the bridge private without a cable?" leads into the hardware [agent].
- Rejected: keep it after the limits of peering - where the jump was felt [user]; at the end of the basics - the presenter chose after the internet slide [user].

### VPC-D26: The talk runs about 40 minutes and keeps every slide

- Decision: 37 slides, about 40 minutes before questions; the Console walkthrough (slide 18) stays. Decided by the presenter, 2026-12-10.
- Why: the presenter chose the longer talk over cuts [user].
- Rejected: keep 30 minutes by cutting the walkthrough and folding slides - the presenter chose 40 minutes [user].

### VPC-D27: Transit Gateway part adds centralized egress and the hybrid link to the bank's data center

- Decision: one slide on centralized egress (one egress VPC with NAT gateways and AWS Network Firewall at the hub) and two on the hybrid link (one VPN or Direct Connect attachment on the hub for every VPC; VPN against Direct Connect, Direct Connect primary with VPN backup). Decided by the presenter, 2026-12-10.
- Why: the hybrid link opens the hybrid cloud aspect of the topic [user]; centralized egress answers the "no shared way out" limit of peering [agent].
- Rejected: Payments isolated by route tables in place of dev and prod, a slide on security group referencing across the hub, inter-Region peering, Flow Logs and Network Manager - the presenter approved only egress and hybrid [user].

### VPC-D28: A Q&A slide with visuals before the closing slide

- Decision: slide 36 shows "Questions?" with the talk's icons on slow orbits and rising question bubbles; the closing slide with the QR codes stays last. Decided by the presenter, 2026-12-10.
- Rejected: Q&A merged into the closing slide so the QR codes stay visible - the presenter chose a separate slide [user].

### VPC-D29: Lesson - security group references do work across a transit gateway

- Decision: slides state that, since 25 September 2024, inbound security group rules can reference a group across a transit gateway for VPC attachments in the same Region when the option is on at the gateway (off by default) and at the attachment, not across Transit Gateway peering and not through Network Firewall inspection. Recorded 2026-12-10 from AWS documentation.
- Why: the feature exists in the current Transit Gateway guide, so the old wording is false [agent].
- Believed: rounds 1 to 3 stated "Transit Gateway does not support security group cross-referencing" (facts list, slide 25 beat F3), taken from older comparisons of peering against Transit Gateway.
- Disproven by: AWS Networking blog "Introducing security group referencing for AWS Transit Gateway" and the Transit Gateway VPC attachment guide, read through AWS Knowledge on 2026-12-10.
- What breaks if ignored: a false limitation on a slide in front of students; a later edit copying the comparison tables restores it.

### VPC-D30: The AWS RAM share stays as one beat of the hub opener, never a slide of its own

- Decision: slide 25 shows the Network account sharing the transit gateway with the organization through AWS RAM as one beat; the talk does not explain RAM, Organizations or account setup further. Decided by the presenter, 2026-12-10.
- Why: without the share, team accounts attach to a hub they cannot see [agent]; a deep dive on RAM moves the talk into the landing zone topic [user].
- Rejected: show only the hub and the attachments - the presenter chose to keep the beat [user].
- Closes VPC-Q8.

### VPC-D31: Peering stays the teaching base; the bank reason to skip it is given where peering is judged and where the choice is made

- Decision: the peering part stays as built; slide 23 notes add the AWS Security Reference Architecture rule (peering MAY be used for fewer than 10 controlled and secured VPCs, otherwise organizations SHOULD use Transit Gateway) and that banks avoid peering because its traffic never passes the central firewall; slide 37 gets a fifth row "A bank: every flow must be inspected" -> "Transit Gateway first". Decided by the presenter, 2026-12-11 (AS1: A).
- Why: a senior banker reviewing the deck said banks use Transit Gateway and he has not seen peering used [user]; bootcamp students still need peering to understand what the hub replaces [agent].
- Rejected: rewrite the story so SkyBank never peers and peering is only a counter-example - the user chose A [user]; keep the deck unchanged - the user chose A [user].
- What breaks if ignored: the deck tells students a bank grows from peering into a hub, which a banker in the room would contradict.

### VPC-D32: Bank network part - one account per edge and one inspection VPC for every flow, firewalls named generically

- Decision: new slide 32 "A bank gives every way in and out its own account" (Internet inbound, Third-party, Data center, Office network, a Security account with the inspection VPC, all attached to the shared hub) and new slide 33 "Every way in or out crosses one inspection VPC" (GWLB endpoint, Gateway Load Balancer, third-party firewall VMs, GENEVE, appliance mode), after slide 31; the firewalls are "third-party firewall VMs behind GWLB", AWS Network Firewall named in the notes as the AWS-native option; slides 32 to 37 move to 34 to 39; 39 slides, about 43 minutes. Decided by the presenter, 2026-12-11 (AS2: A, AS3: B, AS4: A).
- Why: the senior banker reported that banks split Internet inbound, Third-party, DC and Office network into separate accounts and run nearly every flow through a GWLB with third-party firewall VMs [user]; the presenter does not hold the no-landing-zone line strictly - account structure stays when it is meaningful and may grow [user]; AWS SRA requires all inter-VPC traffic to traverse the inspection VPC and keeps ingress, egress and inspection in one Network account, so the per-edge split is stated as bank practice, not as the AWS rule [agent].
- Rejected: inspection folded into slide 29 or told only in the notes - the user chose a new slide [user]; the account split as labels only on the inspection slide, or left out - the user chose its own slide [user]; vendor names (Palo Alto, Fortinet) on the slide - the user chose the generic name [user].
- What breaks if ignored: the Transit Gateway part shows a hub with one egress firewall, which a bank reviewer reads as incomplete; stating the per-edge split as an AWS rule is false.
- Sources: AWS SRA Network account (https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/network.html#:~:text=all%20inter%2DVPC%20traffic%20MUST%20traverse%20the%20inspection%20VPC); GWLB Centralized Egress Inspection (https://docs.aws.amazon.com/reference-architecture-diagrams/latest/gwlb-centralized-egress-inspection/gwlb-centralized-egress-inspection.html#:~:text=Gateway%20Load%20Balancer%20encapsulates%20the%20traffic%20in%20Generic%20Network%20Virtualization%20Encapsulation); appliance mode (https://repost.aws/knowledge-center/transit-gateway-asymmetric-route-fix#:~:text=When%20you%20turn%20on%20appliance%20mode%2C%20traffic%20routes%20through%20the%20same%20firewall%20endpoint%20in%20both%20directions).

### VPC-D33: The hub opener shows a Transit Gateway attachment in each team account

- Decision: slide 25 keeps two beats after the hub - the AWS RAM share, then each team attaches - and the attach beat puts a Transit Gateway attachment icon on every team's line with the label "TGW attachment"; the notes say the attachment is created in the workload account and the Network team accepts it into a hub route table. Decided by the presenter, 2026-12-11 (AS6: A).
- Why: the senior banker noted that in a bank each workload account has its own TGW attachment [user]; only the transit gateway owner can associate route tables and create routes, so the attachment is the team's and the routing the Network team's [agent].
- Rejected: share and attach in one beat - the user chose two [user].

### VPC-D34: The closing slide carries a thank-you line instead of the takeaway slogan

- Decision: slide 39 reads "Thank you" then "for staying connected through every hop"; the slogan "Start with a bridge, grow into a hub" is dropped. Decided by the presenter, 2026-12-11 (AS5).
- Why: the presenter asked for a thank-you quote instead of a slogan [user]; the slogan implied a bank grows from peering into a hub, against VPC-D31 [agent].
- Rejected: the agent's slogan "Learn the bridge, run the bank on a hub" and keeping the old slogan - the user chose a thank-you line [user].

### VPC-D35: The ten slide titles keep their one-line wording, copied into the outline

- Decision: slides 5, 7, 11, 13, 16, 18, 29, 31, 35 and 37 keep the shortened one-line titles they were built with, and `content/outline.md` takes the same wording (outline round 6). Closes VPC-Q9. Decided by the presenter, 2026-12-11, by approving the deck as built ("i approve the current slide deck").
- Why: the presenter approved the deck with these titles on screen [user]. In the round 4 rebuild the workers shortened ten titles so each fits one line, because `scripts/layout-audit.mjs` passed only one-line titles of about 51 characters or fewer and flagged longer ones as "1 line" or "2 lines" depending on `titleLines`. Slide 5: "The slash number says how many addresses you get" (outline: "The number after the slash says ..."); slide 7: "VPCs in two accounts cannot talk by default" (outline: "Two team accounts, two VPCs: they cannot talk by default"); slide 11: "... but exposes Payments" (was "... but opens Payments to the world"); slide 13: "VPC networking runs on a Nitro card, not your CPU" ("dedicated" dropped); slide 16: "... the security group decides" ("who gets in" dropped); slide 18: "A peering takes three steps: request, accept, route"; slide 29: "One egress VPC gives every team a way out"; slide 31: "VPN is up in hours; Direct Connect is private"; slide 35 (slide 33 before the renumbering of 2026-12-11): "One hub for every VPC and the way home"; slide 37 (was 35): "Count your VPCs, check the traffic, then pick". [agent]
- Rejected: restoring the longer outline titles on two lines - it moves each slide body down and on slide 13 needs 50 px more top offset on slide 12 to keep the zoom handoff aligned; the presenter approved the one-line titles [user].

### VPC-D36: Two presenters split the talk at the Transit Gateway part

- Decision: Luc presents the opening, VPC basics, VPC Peering and its limits (slides 1 to 24); Khiem presents from Transit Gateway on (slides 25 to 39); Luc hands over at the end of slide 24 and Khiem opens slide 25 with a bridge from the peering mesh to the hub. Decided by the presenter, 2026-12-12 (`request.md` in the skill repository).
- Why: the presenter assigned the parts [user]; slides 20 to 24 (the limits of peering) go to Luc because Khiem starts at Transit Gateway [agent].
- What breaks if ignored: a script that treats the talk as one voice has no handover, so the change of speaker lands in the middle of a part.

### VPC-D37: The Vietnamese speaker script is spoken style with everyday examples

- Decision: `content/speaker/script.vi.md` is written as spoken Vietnamese with a short everyday example on most slides (apartment block for a VPC, phone prefix for the prefix length, shipper for the most specific route, Zalo friends for non-transitive peering, a transit airport for the hub, airport security for the inspection VPC); the slides keep the AWS diagrams of VPC-D7. Decided by the presenter, 2026-12-12.
- Why: the presenter asked for spoken style and real everyday examples [user]; the examples stay spoken so the slides keep the technical diagrams VPC-D7 chose [agent].

### VPC-D38: Both speaker scripts live in `content/speaker/`

- Decision: the Vietnamese script is `content/speaker/script.vi.md`, beside the English `content/speaker/script.en.md`; the folder is not in `.gitignore`, so both are tracked. Reverses the location of VPC-D11. Decided by the presenter, 2026-12-12.
- Why: the presenter asked that the speaker script be placed in `content/speaker` [user]; the Vietnamese script had been left in the ignored `speaker/` after the English one moved [agent].
- What breaks if ignored: the presenter looks for the script in `content/speaker/` and finds only the English one.

### VPC-D39: The Vietnamese speaker script is git-ignored and never committed without its own approval

- Decision: `content/speaker/script.vi.md` stays in place and is ignored by git through its own line in `.gitignore`; no agent adds it to a commit unless the presenter approves that commit specifically, and an automatic commit run commits everything else and leaves it out. Decided by the presenter, 2026-12-12.
- Why: the presenter asked to revert the tracking and ignore the speaker script, and to ask for approval specially before it enters git [user].
- What breaks if ignored: the spoken script, written for the presenters, reaches git history and any remote without the presenter choosing it.

### VPC-D40: The English speaker script is git-ignored too

- Decision: `content/speaker/script.en.md` is ignored by git through its own line in `.gitignore`, like the Vietnamese script (VPC-D39), and the same approval rule applies to it. The script text stays in the presenter notes of `slide/src/NN.json`, which git tracks. Decided by the presenter, 2026-12-12.
- Why: the presenter chose to ignore the English version as well [user]; I had recommended keeping it tracked because its text is already in the notes [agent].
- What breaks if ignored: the English script reaches git history through a path the presenter did not choose.

## Open questions

### VPC-Q7: Start the slide 4 and 5 loop packets only after the timeline packet's beat

- Question: on slides 4 and 5 (slides 6 and 7 in outline round 4) the loop packet becomes visible as soon as its path shows, so it can run along the same path as the timeline's own packet during that beat; not checked by eye. Delay the loop until that beat ends?
- Recommendation [agent]: decide after the presenter views the slides; if the two packets read as clutter, add the delay in `04.gen.mjs` and `05.gen.mjs`.

### VPC-Q11: Name the second presenter on the cover and the closing slide

- Question: since VPC-D36 two people present, but slide 1 shows only Khiem's name and role and slide 39 only Khiem's LinkedIn and GitHub QR codes.
- Options: A, add Luc's name and role on slide 1 and keep the QR codes as they are; B, A plus Luc's QR codes on slide 39; C, leave both slides as they are and introduce Luc only in speech.
- Recommendation [agent]: A, or B when Luc gives the profile URLs. Asked as AX1 on 2026-12-12.

### VPC-Q10: Export the README slide images again now, or after the presenter's click-through

- Question: `README.md` previews the deck with `slide/export/slide-NN.webp`, exported for the 37-slide deck; since the renumbering and slides 32 and 33 (VPC-D32), the images from slide 32 on show the wrong slides and slides 38 and 39 have none.
- Options: A, export after the presenter clicks through and any edits land, so the images are made once; B, export now.
- Recommendation [agent]: A. Asked as AT1 on 2026-12-11, not answered yet.
