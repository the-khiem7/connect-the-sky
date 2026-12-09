# Content - VPC Peering and Transit Gateway section

| Item | Value |
|---|---|
| Event | FCAJ x FPT University Cloud Mastery, event day "CloudOps - Enterprise In Action" |
| Audience | Bootcamp students learning AWS |
| Duration | About 30 minutes |
| Presenters | 1 (the author) |
| Slide count | 29 in round 1 (28 without the optional walkthrough) |
| Theme | FCAJ |
| Accepted outline round | 1 |

## Discovery

### Intake

| Question | Answer |
|---|---|
| Slide and script language | Slides in English, keeping the AWS terms as the console names them; the script in this file is English; a separate speaker script stays out of git |
| Duration | About 30 minutes |
| Presenters | 1, the author presents and speaks alone |
| Audience level | Knows VPC, subnet and route table from a developer's side - deploying an app onto AWS infrastructure someone else built - not from building the infrastructure as DevOps |
| What they have done | Created a VPC; never created a VPC peering connection or a Transit Gateway |
| Event and other sessions | No agenda; focus on this section only |
| The one change after the talk | Look at a diagram of N VPCs, pick VPC Peering or Transit Gateway, and explain why: connection count, transitive routing, cost |
| Presenter's stories | An illustrative scenario, possibly placed in a case study part of the section |
| Demo | No live demo, time is short. If time allows: a walkthrough that mimics the AWS Console with the Cloudscape UI library inside the slides |
| Order of the talk | Basics first, then VPC Peering, then Transit Gateway; jumping straight to Transit Gateway would lose this audience |
| Visual direction | Everyday examples only for the opening, the story lead-in and the section openers; the technical parts use AWS architecture diagrams with the official AWS service icons, drawn and then zoomed into to reveal the text, like a tech product introduction video; an isometric hardware illustration for the Nitro card |
| Nitro | A small part on how AWS moved virtualization and VPC networking off the host software onto dedicated hardware, the Nitro card |
| Part recaps | Each part ends with a recap slide of rounded tiles holding an illustration and a few words, in the style of an Apple keynote |
| Closing QR | The author's GitHub and LinkedIn (URLs at build) |

### Facts the slides will state

Every number has a source in "Verified figures". A price is valid only for the region printed next to it; slides quote Asia Pacific (Singapore).

- Peering is not transitive: A peered with B and B peered with C does not let A reach C through B. For every VPC to reach every other over peering, each pair needs its own 1:1 connection.
- Peering does not share the other VPC's way out: no internet gateway, NAT device, VPN or Direct Connect of the peer VPC (no edge-to-edge routing).
- Two VPCs whose primary IPv4 CIDR blocks overlap cannot be peered.
- Peering quota: 50 active peering connections per VPC by default, adjustable up to 125.
- A full mesh needs n(n-1)/2 connections: 4 VPCs need 6, 10 need 45, 20 need 190. A Transit Gateway needs n attachments.
- Transit Gateway: attachment-based hub and spoke, up to 5000 attachments per Region, up to 100 Gbps each direction per VPC attachment per Availability Zone.
- Peering cost: no charge to create a peering connection; data within one Availability Zone is free; data across Availability Zones and Regions is charged.
- Transit Gateway cost: an hourly charge per attachment and a charge per GB sent into the gateway. Singapore prices to be read before the build.
- Peering has the lowest latency and supports security group cross-referencing; Transit Gateway adds a hop and does not support security group cross-referencing.
- The Nitro System has three parts: Nitro cards, the Nitro security chip and the Nitro hypervisor. Nitro cards run the VPC data plane, EBS access and local NVMe storage, so the host processor does not spend cycles on them; the Nitro Card for VPC is the one that carries VPC networking, exposed to the instance as the Elastic Network Adapter (ENA).
- Recent Nitro Cards for VPC encrypt VPC traffic between supported instances automatically (AES-256-GCM) with no performance impact, when the instances are in the same VPC or in peered VPCs; the traffic must not pass through a virtual network device or service such as a load balancer or a transit gateway.
- AWS Well-Architected (REL02-BP04) lists "using VPC peering to connect more than two VPCs" as an anti-pattern and recommends hub and spoke.

### Likely misconceptions

| Belief | Correction |
|---|---|
| A-B and B-C are peered, so A reaches C | Peering is not transitive; A-C needs its own peering or a hub |
| Peered VPCs can use each other's NAT or internet gateway | No; peering has no edge-to-edge routing |
| Transit Gateway is always better than peering | For 2 or 3 VPCs peering is free to create, has the lowest latency and costs nothing for same-AZ data; Transit Gateway charges per hour and per GB |
| Any two VPCs can be peered | Overlapping primary CIDR blocks cannot, so CIDR planning comes first |

### Scenarios

1. A startup with 2 VPCs (dev and prod) shares one database: one peering connection is enough and cheapest.
2. A shared-services VPC (logging, CI) is added: a 3-VPC mesh needs 3 peerings; the first mistake is expecting traffic to pass through shared-services.
3. The company grows to 10 VPCs across teams and accounts: 45 peerings, every route table edited by hand; VPC number 11 means 10 more peerings.
4. Move to Transit Gateway: 10 attachments, routing held at the hub, environments separated by Transit Gateway route tables.

### When to pick which

| Situation | Pick |
|---|---|
| 2 VPCs, or a few fixed pairs, low latency and low cost needed | VPC Peering |
| About 3 VPCs or more and still growing, many accounts, routing managed in one place | Transit Gateway |
| Traffic leaves through one central VPC (central egress, VPN, Direct Connect) | Transit Gateway |

## Angle

Chosen 2026-12-09, merged from the three proposed angles.

| Field | Value |
|---|---|
| Section title | VPC Peering & Transit Gateway: Connecting the Sky |
| Promise | Look at a diagram of N VPCs, pick VPC Peering or Transit Gateway, and explain why |
| Arc | Basics, VPC Peering, the limits of peering, the Nitro card underneath, Transit Gateway, how to choose |
| Opening hook | Two offices of one company that cannot call each other until someone builds the line |
| Closing takeaway | Start with a bridge, grow into a hub |
| Visual register | Everyday examples only in the opening and the openers of each part; AWS architecture diagrams with the official icons for the technical parts, drawn and then zoomed into; an isometric server for the Nitro card; a recap slide of rounded tiles after each part |
| Leaves out | AWS Cloud WAN, AWS PrivateLink, multi-region designs, BGP |
| Fit | Starts from what a developer who deploys onto AWS already knows (VPC, subnet, route table) and moves one step at a time |

Not taken:

- Angle A alone, "Peering works until your fourth VPC" (scale pain, then the right tool), Angle B alone, "Three things VPC peering will never do for you" (myth and correction), and Angle C alone, "From 2 VPCs to 20" (case study): the author liked all three and asked for one talk running from the basics into VPC Peering and then Transit Gateway; A's counting, B's myths and C's growing company are folded into the merged arc.
- One everyday metaphor carried through the whole talk (islands, bridges and a central harbour): the author asked for AWS architecture diagrams in the technical parts.

## Key messages

A VPC peering connection is a private bridge between two VPCs; a Transit Gateway is a hub for many.

1. Peering is cheap, fast and simple, but it is not transitive and it shares no way out.
2. A full mesh of peerings grows as n(n-1)/2, a hub grows as n.
3. Transit Gateway routes through the hub and separates environments, at the price of one hop and a charge per hour and per GB.

## Audience rules

| Term | Everyday name on first use |
|---|---|
| CIDR block | The VPC's address range |
| Route table | The signpost that tells a packet where to go next |
| VPC peering connection | A private bridge between two VPCs |
| Transitive routing | Passing through one network to reach another |
| Edge-to-edge routing | Borrowing the other VPC's way out (its NAT or internet gateway) |
| Transit Gateway attachment | A VPC's connection to the hub |
| Data plane | The part that actually moves the packets |

Words left out of the talk: BGP, ECMP, SR-IOV, Cloud WAN, PrivateLink.

## Word outline

Round 1. Cover and closing carry the section title and the takeaway; every other title is a claim.

| Slide | Beat | Title | Points | Evidence | Time |
|---|---|---|---|---|---|
| 1 | Cover | VPC Peering & Transit Gateway: Connecting the Sky | Speaker, event, FCAJ | - | 0 |
| 2 | Opening hook | Two offices of one company cannot call each other until someone builds the line | Same company, separate networks; a line has to be built; today: how AWS builds it | Everyday illustration | 1 |
| 3 | Basics | Your app already lives in a private network: a VPC | Address range; subnets in Availability Zones; your EC2 or container inside | Architecture diagram: VPC, 2 subnets, instance | 1.5 |
| 4 | Basics | The route table decides where packets leave a subnet | `local` route; `0.0.0.0/0` to the internet gateway; one table per subnet | Diagram, zoom into the route table | 1.5 |
| 5 | Basics | Two VPCs cannot talk by default, even in one account | Isolation is the default; no route between them; something must connect them | Diagram: two VPCs, blocked packet | 1 |
| 6 | Recap 1 | A VPC is private and isolated by default | VPC = private network; route table = signpost; isolated by default | Rounded tiles | 0.5 |
| 7 | Peering opener | A private bridge between two buildings beats going out through the street | Everyday image of a skybridge | Everyday illustration | 0.5 |
| 8 | Peering | A VPC peering joins two VPCs like one network | Private IPs; same or other account; same or other Region; stays on the AWS backbone | Diagram: dev VPC, prod VPC, peering | 1.5 |
| 9 | Peering | Peering works only once both sides add a route | Request and accept; route in both tables; security groups still apply | Diagram, zoom into both route tables | 1.5 |
| 10 | Peering | Overlapping address ranges make peering impossible, so plan CIDR blocks first | `10.0.0.0/16` against `10.0.0.0/16` is rejected; overlap blocks even with secondary blocks | AWS whitepaper | 1 |
| 11 | Peering, optional | Creating a peering takes three steps in the console: request, accept, route | Mock AWS Console screens in Cloudscape style | Walkthrough, kept only if time allows | 1.5 |
| 12 | Recap 2 | Peering: a bridge with routes on both sides | Bridge between two VPCs; routes on both sides; no overlapping ranges | Rounded tiles | 0.5 |
| 13 | Limits | Peering is not transitive: A cannot reach C via B | The quiz first; the packet stops at B; A-C needs its own peering | Diagram: 3 VPCs, animated packet | 1.5 |
| 14 | Limits | A peer cannot borrow your NAT or internet gateway | No edge-to-edge routing; also VPN and Direct Connect | re:Post article | 1 |
| 15 | Limits | Each new VPC needs a peering to every other VPC | 4 VPCs = 6, 10 = 45, 20 = 190; every route table edited by hand | Mesh drawn line by line | 1.5 |
| 16 | Limits | AWS calls multi-VPC peering an anti-pattern | Well-Architected REL02-BP04; 50 peerings per VPC, up to 125 | Well-Architected, quotas page | 0.5 |
| 17 | Recap 3 | Peering: not transitive, no shared way out | Not transitive; no shared way out; mesh grows as n(n-1)/2 | Rounded tiles | 0.5 |
| 18 | Nitro | VPC networking does not run on your server's CPU: it runs on a dedicated Nitro card | Nitro card, security chip, hypervisor; the VPC data plane offloaded; ENA is what your instance sees | Isometric server, zoom into the Nitro Card for VPC | 1.5 |
| 19 | Nitro | The Nitro card encrypts traffic between peered VPCs, but not through a transit gateway | AES-256-GCM on supported instances; same or peered VPC; not through a load balancer or transit gateway | Nitro security whitepaper | 1 |
| 20 | Recap 4 | Nitro moves VPC networking onto a card | Networking on hardware; host CPU left to you; encryption in VPC and peering | Rounded tiles | 0.5 |
| 21 | Hub opener | A city that outgrows its bridges builds a central station | Everyday image of a transit hub | Everyday illustration | 0.5 |
| 22 | Transit Gateway | Transit Gateway: one hub, one attachment per VPC | 10 VPCs = 10 attachments instead of 45 peerings; up to 5000 attachments per Region | Diagram: mesh morphs into hub and spoke | 1.5 |
| 23 | Transit Gateway | Transit Gateway routes A to C through the hub | Packet passes through the hub; routing held in one place | Diagram, animated packet through the hub | 1 |
| 24 | Transit Gateway | Route tables keep dev and prod apart on one hub | Association and propagation; dev cannot reach prod; shared services reach both | Diagram, zoom into two TGW route tables | 1.5 |
| 25 | Transit Gateway | The hub costs one extra hop and a charge per hour and per gigabyte | Added latency; per-attachment hourly charge and per-GB processing, Singapore prices; no security group cross-reference | Pricing page, whitepaper comparison | 1 |
| 26 | Recap 5 | Transit Gateway: one hub for every VPC | One hub, n attachments; transitive routing; route tables for separation | Rounded tiles | 0.5 |
| 27 | Choose | Peering costs less in dollars; the hub pays back in effort as VPCs grow | Monthly bill of 3 and 10 VPCs with each option, Singapore prices; connections to manage: 3 against 3, 45 against 10 | `content/research/pricing-singapore.md` | 1.5 |
| 28 | Choose | Count your VPCs, check whether traffic must pass through, then pick | Decision table: VPC count, transit need, cost | When-to-pick table | 1.5 |
| 29 | Closing | Start with a bridge, grow into a hub | Takeaway; GitHub and LinkedIn QR codes | FCAJ closing slide | 1 |

Total: 30 minutes with slide 11, 28.5 without.

## Metaphor table

Everyday images open the talk and each part only; the technical slides speak in AWS architecture diagrams.

| Everyday image | Technical meaning | Slides |
|---|---|---|
| Two offices of one company with no phone line between them | Two VPCs, isolated by default | 2 |
| A private skybridge between two buildings, instead of going down to the street | VPC peering: private path, no internet | 7 |
| A city that outgrows its bridges builds a central station | Transit Gateway: one hub, one line per VPC | 21 |
| Signpost | Route table | 4, 9, 24 (spoken only) |

## Visual outline

Shared figures keep their colour, size and place between neighbouring slides: VPC A (left, green border), VPC B (right), VPC C (bottom) from slide 5 to slide 15; the mesh of slide 15 is the figure that morphs into the hub on slide 22. Beats are the fragments, in order; F1 is the opening rest state.

| Slide | Visual | Metaphor | Beats | Ambient | Background |
|---|---|---|---|---|---|
| 1 | Cover: title, presenter name and role, event line | none | none | background arc settles | `arc-glow.svg` |
| 2 | Two office buildings drawn in flat line art, a dashed phone line between them that is missing; claim as a big statement on the left | Two offices | F1 buildings and claim; F2 the missing line drawn in, then a red cross on it; F3 "Today: how AWS builds the line" | none | bloom |
| 3 | AWS diagram built up: AWS Cloud, Region, VPC `10.0.0.0/16`, two AZ boxes, one subnet each, an EC2 instance labelled "your app"; camera zooms into the VPC label to reveal "private network" | none | F1 AWS Cloud and Region; F2 VPC box draws its border, CIDR appears; F3 subnets in two AZs; F4 the instance enters, labelled "your app"; F5 zoom to the CIDR: "the VPC's address range" | none | slate |
| 4 | Same diagram as slide 3, moved left; a route table card slides in on the right; zoom into its rows | Signpost (spoken) | F1 diagram from slide 3; F2 route table card with `10.0.0.0/16 -> local`; F3 row `0.0.0.0/0 -> igw` highlighted, internet gateway icon enters and a packet goes out; F4 "one route table per subnet" note | packet loop out to the internet gateway | slate |
| 5 | Two VPCs side by side (A `10.0.0.0/16`, B `10.1.0.0/16`), a packet leaves A towards B and stops at A's border with a red block | none | F1 both VPCs; F2 packet travels and bounces at the border; F3 "no route between them" with both route tables showing only `local` | packet bounce loop | slate |
| 6 | Recap: three rounded tiles - VPC icon "VPC = your private network", router icon "Route table = signpost", lock drawn on two boxes "Isolated by default" | none | F1 tiles rise in one by one at rest | none | `aurora-teal.svg` |
| 7 | Two buildings with a glass skybridge between them, a person walking across; below, a faint street with traffic | Skybridge | F1 buildings; F2 skybridge draws across; F3 claim line | person walks the bridge | bloom |
| 8 | Slide 5 figure reused: VPC A "dev" and VPC B "prod"; a peering connection icon in the middle, a line draws between the VPCs; labels "private IPs", "same or other account", "same or other Region", "stays on the AWS backbone" | none | F1 two VPCs; F2 peering line draws with the peering icon; F3 the four properties enter one by one as chips | packets flow both ways along the peering line | slate |
| 9 | Same figure; both route tables zoom in under their VPC; the row `10.1.0.0/16 -> pcx-1a2b` appears in A, `10.0.0.0/16 -> pcx-1a2b` in B; packet crosses only after both rows exist | Signpost (spoken) | F1 figure with peering line, packet stuck; F2 request then accept badges; F3 route added in A, packet still returns blocked; F4 route added in B, packet makes the round trip; F5 note "security groups still apply" | round trip loop after F4 | slate |
| 10 | Two VPC labels with the same CIDR `10.0.0.0/16`; the peering line tries to draw and snaps with a red "rejected"; then B re-labels to `10.1.0.0/16` and the line connects | none | F1 two identical CIDRs; F2 line snaps, "overlap"; F3 rule: plan CIDR blocks first, B re-labelled, line connects | none | slate |
| 11 | Optional walkthrough: three mock console panels in Cloudscape style (Create peering connection form, Accept request dialog, Edit routes table), one after another; a cursor clicks the primary button | none | F1 panel 1 "Request"; F2 panel 2 "Accept"; F3 panel 3 "Route" | cursor moves between fields | slate |
| 12 | Recap: three tiles - peering icon "Private bridge between two VPCs", two route rows "Routes on both sides", two overlapping circles "No overlapping ranges" | none | F1 tiles at rest | none | `aurora-green.svg` |
| 13 | Three VPCs A, B, C in a line, peerings A-B and B-C; question "Can A reach C?"; a packet from A arrives at B and stops; a dashed A-C peering appears as the answer | none | F1 three VPCs and two peerings, question on screen; F2 packet A to B, stops at B with "not transitive"; F3 dashed A-C peering: "needs its own peering" | none | slate |
| 14 | VPC A with a NAT gateway and an internet gateway, peered VPC B; B's packet aims for A's internet gateway and is blocked at A's edge | none | F1 A with NAT and IGW, B peered; F2 packet from B blocked; F3 "no edge-to-edge routing: no NAT, no IGW, no VPN, no Direct Connect" | none | slate |
| 15 | Full mesh drawn line by line: 4 VPCs (6 lines), then 10 (45 lines), then 20 (190 lines) with a big counter | none | F1 4 VPCs, 6 lines, counter 6; F2 10 VPCs, counter 45; F3 20 VPCs, counter 190, formula `n(n-1)/2` | none | sweep |
| 16 | One big quote card: "Well-Architected REL02-BP04: peering more than two VPCs is an anti-pattern", with quota chips "50 per VPC, up to 125" | none | F1 quote; F2 quota chips | none | navy |
| 17 | Recap: three tiles - three VPCs with a broken middle "Not transitive", blocked gateway "No shared way out", tangle of lines "Mesh grows as n(n-1)/2" | none | F1 tiles at rest | none | `aurora-magenta.svg` |
| 18 | Isometric server drawn in SVG: chassis, CPU and memory, three Nitro cards, the security chip; camera zooms into the Nitro Card for VPC; label "VPC data plane runs here"; ENA arrow to the instance | none | F1 isometric server; F2 parts labelled: host CPU "yours", Nitro cards, security chip; F3 zoom into the Nitro Card for VPC, "VPC data plane"; F4 ENA arrow: "what your instance sees" | slow light pulse along the card traces | violet with `cubes.svg` |
| 19 | Three paths from the same Nitro card: same VPC (lock, green), peered VPC (lock, green), through a transit gateway (no lock, grey) | none | F1 same VPC encrypted; F2 peered VPC encrypted; F3 through the transit gateway: not encrypted by the card | packets with a lock on the green paths | violet |
| 20 | Recap: three tiles - card icon "Networking on hardware", CPU "Host CPU left for you", lock "Encrypted within VPC and peering" | none | F1 tiles at rest | none | `aurora-gold.svg` |
| 21 | City skyline with tangled bridges, then a central station drawn in the middle with straight lines to each building | Central station | F1 tangled bridges; F2 station and straight lines; F3 claim line | trains move along the lines | bloom |
| 22 | The 10-VPC mesh of slide 15 morphs: the 45 lines collapse into 10 spokes to a Transit Gateway icon in the centre; counter 45 to 10 | none | F1 mesh of 10 VPCs, counter 45; F2 morph to hub and spoke, counter 10 attachments; F3 chip "up to 5000 attachments per Region" | none | slate |
| 23 | Hub figure with three VPCs A, B, C; a packet from A goes into the hub and out to C; one route table at the hub highlighted | none | F1 hub with A, B, C; F2 packet A to hub to C, "transitive"; F3 hub route table zooms in: routes held in one place | packet loop A to C | slate |
| 24 | Hub with dev VPCs, prod VPCs and a shared-services VPC; two TGW route tables (dev, prod); association and propagation lines; dev packet to prod blocked, both reach shared | none | F1 hub with three groups; F2 dev route table zooms in; F3 prod route table; F4 dev to prod blocked, both reach shared services | none | slate |
| 25 | Split: left the extra hop (A to hub to B against A to B), right the price card "0.07 USD per attachment per hour, 0.02 USD per GB, Singapore" | none | F1 hop comparison; F2 price card; F3 note "no security group reference across the hub" | none | sweep |
| 26 | Recap: three tiles - hub icon "One hub, one attachment per VPC", arrow through hub "Transitive routing", two tables "Route tables separate environments" | none | F1 tiles at rest | none | `aurora-teal.svg` |
| 27 | Two-column comparison for 3 and 10 VPCs: monthly bill (peering 10 USD, hub 183 USD; peering 10 USD, hub 541 USD) and connections to manage (3 against 3; 45 against 10) | none | F1 3 VPCs: bill and connections; F2 10 VPCs: bill and connections; F3 takeaway "pay in dollars or pay in effort" | none | navy |
| 28 | Decision table: rows "2 or 3 VPCs, no transit" -> peering; "many VPCs or transit needed" -> Transit Gateway; "separate dev and prod" -> Transit Gateway route tables | none | F1 table header; F2 row 1; F3 row 2; F4 row 3 | none | navy |
| 29 | Closing: white "Thank you!", takeaway line "Start with a bridge, grow into a hub", QR codes for LinkedIn and GitHub | none | none | background sweep settles | `light-sweep.svg` |

## Build guideline

- Diagrams follow the AWS architecture style: group boxes with the official group icon in the top-left corner, service and resource icons from `slide/assets/aws-icons/` used unaltered, labels at least 40 px; Availability Zones are dashed boxes because AWS ships no AZ icon.
- Colours: VPC border `#7aa116`, Transit Gateway `#8c4fff`, packets AWS orange `#ff9900`, blocked red `#ff5c5c`, allowed green `#3ddc84`; text white on the FCAJ backgrounds.
- Motion: draw, then zoom: a diagram enters part by part as the presenter names each part, then the camera scales into the part that carries the claim. A packet moves along the path in the flow direction. A figure reused on the next slide keeps its place and colour.
- Every tween uses `fromTo` in the slide's registered timeline, so a seek lands on the same frame; fragment F<k> is the time beat k reaches rest. A slide script opens each click with `beat(k)`, and `scripts/derive-holds.mjs` measures F<k> from where that beat's last tween ends; no fragment time is typed (VPC-D20).
- Recaps use the shared rounded tiles (`.sm-tiles`, `.sm-tile`): one drawing and one short line per tile.
- Text the audience reads is at least 40 px; kicker, copyright and page number are brand chrome.

## Outline rounds

| Round | Change | Accepted |
|---|---|---|
| 1 | First full outline, 29 slides | Yes, 2026-12-09 |
| 3 | Titles shortened to one line or two even lines after the presenter asked that no title leave a word alone on its last line; each keeps its claim (slides 3, 4, 5, 8, 9, 13, 14, 15, 16, 22, 23, 24, 25) and the five recaps get a claim instead of "Part N in three tiles" (slides 6, 12, 17, 20, 26) | Yes, 2026-12-10 |
| 2 | Slide 27 claim changed: Singapore prices show peering cheaper than Transit Gateway at 3 and at 10 VPCs (1,000 GB a month), so "the hub pays for itself" was false on the bill | Pending, shown to the presenter with the built deck |

## Verified figures

| Figure | Source |
|---|---|
| Peering is not transitive | [AWS whitepaper, VPC peering](https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/vpc-peering.html#:~:text=Amazon%20VPCs%20do%20not%20support%20transitive%20peering) |
| No edge-to-edge routing through IGW, NAT, VPN, Direct Connect | [re:Post, VPC peering connectivity](https://repost.aws/knowledge-center/vpc-peering-connectivity#:~:text=VPC%20peering%20doesn't%20support%20edge%2Dto%2Dedge%20routing) |
| Overlapping primary CIDR blocks cannot be peered | [AWS whitepaper, VPC peering](https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/vpc-peering.html#:~:text=two%20VPCs%20cannot%20be%20peered%20if%20their%20primary%20IPv4%20CIDR%20block%20overlaps) |
| 50 peerings per VPC, adjustable to 125 | [VPC peering quotas](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-connection-quotas.html#:~:text=Active%20VPC%20peering%20connections%20per%20VPC) |
| 5000 attachments per Region, full mesh against hub and spoke | [AWS whitepaper, multi-VPC](https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/transit-vpc-solution.html#:~:text=5000%20attachments%20per%20Region) |
| 100 Gbps per VPC attachment per AZ | [Transit Gateway quotas](https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html#:~:text=Bandwidth%20per%20VPC%20attachment%20per%20Availability%20Zone) |
| Peering free to create, same-AZ data free | [What is VPC peering](https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html#:~:text=There%20is%20no%20charge%20to%20create%20a%20VPC%20peering%20connection) |
| Transit Gateway charge model (per attachment hour, per GB); AWS example 0.05 USD per hour per VPC attachment, 0.02 USD per GB in US East (Ohio) | [Transit Gateway pricing](https://aws.amazon.com/transit-gateway/pricing/#:~:text=%240.05%20per%20VPC%20attachment) - Singapore price not yet read |
| Nitro cards, security chip, hypervisor; Nitro cards run the VPC data plane | [AWS HPC blog, Nitro System](https://aws.amazon.com/blogs/hpc/bare-metal-performance-with-the-aws-nitro-system/#:~:text=Nitro%20cards%20provide%20controllers%20for%20the%20VPC%20data%20plane) |
| Nitro Card for VPC, ENA interface, in-transit encryption only in the same or peered VPCs, not through a transit gateway | [Security design of the AWS Nitro System](https://docs.aws.amazon.com/whitepapers/latest/security-design-of-aws-nitro-system/the-components-of-the-nitro-system.html#:~:text=The%20traffic%20must%20not%20pass%20through%20a%20virtual%20network%20device) |
| Singapore: Transit Gateway 0.07 USD per attachment hour, 0.02 USD per GB processed; inter-AZ 0.01 USD per GB each direction; monthly totals for 3 and 10 VPCs | `content/research/pricing-singapore.md` (AWS Price List API, effective 2026-12-01, with SKUs) |
| Peering for more than two VPCs is an anti-pattern | [Well-Architected REL02-BP04](https://docs.aws.amazon.com/wellarchitected/2023-10-03/framework/rel_planning_network_topology_prefer_hub_and_spoke.html#:~:text=Using%20VPC%20peering%20to%20connect%20more%20than%20two%20VPCs) |
