# Content - VPC Peering and Transit Gateway section

| Item | Value |
|---|---|
| Event | FCAJ x FPT University Cloud Mastery, event day "CloudOps - Enterprise In Action" |
| Audience | Bootcamp students learning AWS |
| Duration | About 43 minutes, then questions |
| Presenters | 1 (the author) |
| Slide count | 39 in round 5 |
| Theme | FCAJ |
| Accepted outline round | 6 |

## Discovery

### Intake

| Question | Answer |
|---|---|
| Slide and script language | Slides in English, keeping the AWS terms as the console names them; the script in this file is English; a separate speaker script stays out of git |
| Duration | About 40 minutes (raised from 30 in round 4, so no slide is cut) |
| Presenters | 1, the author presents and speaks alone |
| Audience level | Knows VPC, subnet and route table from a developer's side - deploying an app onto AWS infrastructure someone else built - not from building the infrastructure as DevOps |
| What they have done | Created a VPC, usually one VPC in one account for a lab; never created a VPC peering connection or a Transit Gateway |
| Event and other sessions | No agenda; focus on this section only |
| The one change after the talk | Look at a diagram of N VPCs, pick VPC Peering or Transit Gateway, and explain why: connection count, transitive routing, cost |
| Presenter's stories | One running story from round 4: a bank whose engineering teams each own an AWS account; every example in the talk is one of its teams |
| Demo | No live demo. A walkthrough that mimics the AWS Console with the Cloudscape UI library inside the slides (slide 18) |
| Order of the talk | The students' single-account habit, then why a company splits accounts, then basics, VPC Peering with what runs underneath, the limits, Transit Gateway with shared egress and the link to the bank's own data center, how to choose |
| Visual direction | No everyday analogy (buildings, bridges, cities); the opening and the part openers are frames of the bank story drawn with AWS account boxes and team labels; the technical parts use AWS architecture diagrams with the official AWS service icons, drawn and then zoomed into, like a tech product introduction video; an isometric zoom from an AWS data center down to the Nitro card |
| Nitro | Placed inside the peering part, after "why not the public internet": a zoom from the data center building to the hall, a row of racks, one rack, one server, then the Nitro Card for VPC |
| Part recaps | Each part ends with a recap slide of rounded tiles holding an illustration and a few words, in the style of an Apple keynote |
| Questions | A Q&A slide with visuals around it before the closing slide |
| Closing QR | The author's GitHub and LinkedIn (URLs at build) |

### The story

SkyBank is a fictional bank. Its engineering department is split into teams, each responsible for one part of the business, and each team owns one AWS account with its own VPC and its own CI/CD pipeline. The core banking system still runs in the bank's own data center.

| Account | Team | VPC CIDR | Appears on |
|---|---|---|---|
| Mobile App | The customer app and its API | `10.0.0.0/16` | 3, 7, 9-11, 15-16, 20 |
| Payments | Transfers and cards | `10.1.0.0/16` | 3, 7, 9-11, 15-17, 20, 30 |
| Fraud | Scores every payment | `10.2.0.0/16` | 3, 20, 27, 29 |
| Lending | Loans; picked the same range as Payments first | `10.1.0.0/16`, then `10.3.0.0/16` | 17 |
| Data | Reports and analytics | `10.4.0.0/16` | 3, 22 |
| Network | The platform team that owns the hub, the egress VPC and the link home | egress `10.100.0.0/16` | 25, 29-31 |
| On premises | Core banking in the bank's own data center | `172.16.0.0/16` | 21, 30, 31 |

Why a bank and not an online shop or a food delivery app: the services of a shop could all run in one EKS cluster, so separate accounts look like a choice nobody needs; a bank separates accounts for isolation and audit, and keeps a core system on premises, which gives the hybrid part a reason (VPC-D24). AWS's Open Banking reference architecture shows the same shape: core banking on premises, Direct Connect and VPN to AWS, a Transit Gateway hub shared by workloads in different accounts. No AWS page makes this a rule, so the slides say "a reference architecture shows", never "AWS requires".

### Facts the slides will state

Every number has a source in "Verified figures" or in `content/research/storyline-round4.md`. A price is valid only for the region printed next to it; slides quote Asia Pacific (Singapore).

- An IPv4 address has 32 bits; the number after the slash is how many leading bits are fixed, so `/16` leaves 16 bits free: 65,536 addresses; `/24` leaves 256; a VPC block is between `/16` and `/28`; AWS keeps 5 addresses of every subnet.
- `0.0.0.0/0` fixes no bit, so it matches every IPv4 address; the most specific route wins, so traffic to `10.0.0.0/16` still stays `local`.
- Peering is not transitive: A peered with B and B peered with C does not let A reach C through B. For every VPC to reach every other over peering, each pair needs its own 1:1 connection.
- Peering does not share the other VPC's way out: no internet gateway, NAT device, VPN or Direct Connect of the peer VPC (no edge-to-edge routing).
- Peering traffic uses private IP addresses and needs no internet gateway, VPN or appliance; it stays on the AWS global backbone and never crosses the public internet; inter-Region peering traffic is encrypted (do not extend that to same-Region peering). Calling over public IPs instead costs 0.005 USD per public IPv4 address per hour and 0.01 USD per GB each way in the same Region, Singapore.
- A security group is stateful, holds allow rules only and lets no inbound traffic in by default (outbound is open by default); a rule can name a security group of a peered VPC in the same Region, written `<account number>/sg-...` when the peer is another account.
- Two VPCs whose primary IPv4 CIDR blocks overlap cannot be peered.
- Peering quota: 50 active peering connections per VPC by default, adjustable up to 125.
- A full mesh needs n(n-1)/2 connections: 4 VPCs need 6, 10 need 45, 20 need 190. A Transit Gateway needs n attachments.
- Transit Gateway: attachment-based hub and spoke, up to 5000 attachments per Region, up to 100 Gbps each direction per VPC attachment per Availability Zone; shared with other accounts through AWS Resource Access Manager.
- Peering cost: no charge to create a peering connection; data within one Availability Zone is free; data across Availability Zones and Regions is charged.
- Transit Gateway cost: 0.07 USD per attachment per hour and 0.02 USD per GB sent into the gateway, Singapore.
- Peering has the lowest latency; Transit Gateway adds a hop. Since 25 September 2024, inbound security group rules can reference a group across a transit gateway for VPC attachments in the same Region, when the option is on at the gateway (off by default) and at the attachment; not across Transit Gateway peering, not through Network Firewall (round 1 said they did not work at all; corrected in round 4, VPC-D29).
- Centralized egress: the team VPCs send all traffic through the hub to one egress VPC with one NAT gateway per AZ, optionally inspected by AWS Network Firewall with appliance mode on its attachment; the whitepaper calls a NAT gateway in every spoke "cost prohibitive" and notes the extra Transit Gateway processing charge, so a local NAT can still win for one VPC with huge traffic. NAT gateway in Singapore: 0.059 USD per hour and 0.059 USD per GB processed.
- Hybrid: one Site-to-Site VPN or Direct Connect attachment on the hub reaches every attached VPC (Direct Connect through a Direct Connect gateway and a transit virtual interface); VPN runs encrypted over the internet, up to 1.25 Gbps per standard tunnel (Large Bandwidth Tunnel up to 5 Gbps on a transit gateway); Direct Connect is a dedicated port of 1, 10 or 100 Gbps in Singapore; Direct Connect primary with a lower-cost VPN backup is a pattern AWS describes. Singapore: VPN 0.05 USD per connection hour plus the 0.07 USD attachment hour; Direct Connect 1 Gbps port 0.30 USD per hour.
- The Nitro System has three parts: Nitro cards, the Nitro security chip and the Nitro hypervisor. Nitro cards run the VPC data plane, EBS access and local NVMe storage, so the host processor does not spend cycles on them; the Nitro Card for VPC is the one that carries VPC networking, exposed to the instance as the Elastic Network Adapter (ENA).
- Recent Nitro Cards for VPC encrypt VPC traffic between supported instances automatically (AES-256-GCM) with no performance impact, when the instances are in the same VPC or in peered VPCs; the traffic must not pass through a virtual network device or service such as a load balancer or a transit gateway.
- AWS Well-Architected (REL02-BP04) lists "using VPC peering to connect more than two VPCs" as an anti-pattern and recommends hub and spoke.

### Likely misconceptions

| Belief | Correction |
|---|---|
| One account and one VPC is how real projects run | It is how labs run; a company gives each team its own account |
| The VPCs could just call each other over the internet | They could, but every service then has a public address and an open door; peering keeps the call on private addresses |
| Peering plus a route means traffic flows | The security group of the target still has to allow it |
| A-B and B-C are peered, so A reaches C | Peering is not transitive; A-C needs its own peering or a hub |
| Peered VPCs can use each other's NAT, internet gateway, VPN or Direct Connect | No; peering has no edge-to-edge routing |
| Transit Gateway is always better than peering | For 2 or 3 VPCs peering is free to create, has the lowest latency and costs nothing for same-AZ data; Transit Gateway charges per hour and per GB |
| Any two VPCs can be peered | Overlapping primary CIDR blocks cannot, so CIDR planning comes first |

### When to pick which

| Situation | Pick |
|---|---|
| 2 VPCs, or a few fixed pairs, low latency and low cost needed | VPC Peering |
| About 3 VPCs or more and still growing, many accounts, routing managed in one place | Transit Gateway |
| Every team needs the same way out, or the bank's own data center | Transit Gateway (centralized egress, VPN, Direct Connect) |

## Angle

Chosen 2026-12-09, merged from the three proposed angles; story changed in round 4 (VPC-D24).

| Field | Value |
|---|---|
| Section title | VPC Peering & Transit Gateway: Connecting the Sky |
| Promise | Look at a diagram of N VPCs, pick VPC Peering or Transit Gateway, and explain why |
| Arc | Your lab in one account, a bank in many; basics; VPC Peering and what runs underneath; the limits of peering; Transit Gateway, shared egress and the link home; how to choose |
| Opening hook | In your labs everything lives in one account; at a bank every team owns its own, and their networks must still talk |
| Closing takeaway | A thank-you line, "Thank you for staying connected through every hop"; the slogan "Start with a bridge, grow into a hub" was dropped in round 5 (VPC-D34) |
| Visual register | Story frames drawn as AWS account boxes with team labels in the opening and the part openers; AWS architecture diagrams with the official icons for the technical parts, drawn and then zoomed into; an isometric zoom from a data center to the Nitro card; a recap slide of rounded tiles after each part |
| Leaves out | AWS Cloud WAN, AWS PrivateLink, inter-Region Transit Gateway peering, BGP |
| Fit | Starts from what a student who deploys onto AWS already knows (VPC, subnet, route table) and moves one step at a time |

Not taken:

- Angle A alone, "Peering works until your fourth VPC" (scale pain, then the right tool), Angle B alone, "Three things VPC peering will never do for you" (myth and correction), and Angle C alone, "From 2 VPCs to 20" (case study): the author liked all three and asked for one talk running from the basics into VPC Peering and then Transit Gateway; A's counting, B's myths and C's growing company are folded into the merged arc.
- One everyday metaphor carried through the whole talk (islands, bridges and a central harbour): the author asked for AWS architecture diagrams in the technical parts.
- Everyday openers of rounds 1 to 3 (two offices with no phone line, a skybridge between two buildings, a city that builds a central station): the presenter found them forced; replaced by the bank story in round 4.
- An online shop (Orders, Payment, Delivery) or a food delivery app as the story: its services could live in one EKS cluster, so separate accounts look unmotivated; the presenter chose the bank.

## Key messages

A VPC peering connection is a private bridge between two VPCs; a Transit Gateway is a hub for many.

1. Peering is cheap, fast, private and simple, but it is not transitive and it shares no way out.
2. A full mesh of peerings grows as n(n-1)/2, a hub grows as n.
3. Transit Gateway routes through the hub, separates environments, shares one way out and one line home, at the price of one hop and a charge per hour and per GB.

## Audience rules

| Term | Everyday name on first use |
|---|---|
| AWS account | A team's own space on AWS, with its own bill and permissions |
| CIDR block | The VPC's address range |
| Prefix length (`/16`) | How many leading bits are fixed |
| Route table | The signpost that tells a packet where to go next |
| Security group | The door guard of each instance |
| VPC peering connection | A private bridge between two VPCs |
| Transitive routing | Passing through one network to reach another |
| Edge-to-edge routing | Borrowing the other VPC's way out (its NAT or internet gateway) |
| Transit Gateway attachment | A VPC's connection to the hub |
| NAT gateway | The shared way out to the internet for private instances |
| Site-to-Site VPN | An encrypted tunnel over the internet to your own data center |
| Direct Connect | A private line from your data center into AWS |
| Data plane | The part that actually moves the packets |

Words left out of the talk: BGP, ECMP, SR-IOV, Cloud WAN, PrivateLink.

## Word outline

Round 5. The cover carries the section title, the closing a thank-you line, the Q&A slide carries "Questions?"; every other title is a claim on one line or two even lines (VPC-D17). "Was" names the slide of round 3 it comes from.

| Slide | Was | Beat | Title | Points | Evidence | Time |
|---|---|---|---|---|---|---|
| 1 | 1 | Cover | VPC Peering & Transit Gateway: Connecting the Sky | Speaker, event, FCAJ | - | 0 |
| 2 | new | Opening | In your labs, everything lives in one account and one VPC | One account, one VPC, the app and its database together; normal while learning | Story frame | 1 |
| 3 | 2 | Opening | A bank gives every team its own AWS account | Teams own a part of the business; own account, own pipeline; an account is the isolation, access and billing boundary and limits the blast radius; one shared account breeds conflicts; today: how their networks talk | AWS multi-account whitepaper | 1.5 |
| 4 | 3 | Basics | Your app already lives in a private network: a VPC | Address range; subnets in Availability Zones; your EC2 or container inside | Architecture diagram, zoom into the CIDR | 1.5 |
| 5 | new | Basics | The slash number says how many addresses you get | 32 bits; `/16` fixes 16, leaves 65,536; `/24` leaves 256; VPC from `/16` to `/28`; 5 kept per subnet | VPC CIDR docs | 1.5 |
| 6 | 4 | Basics | The route table decides where packets leave a subnet | `local` route; `0.0.0.0/0` fixes no bit, so it matches everything, to the internet gateway; the most specific route wins | Diagram, zoom into the route table | 1.5 |
| 7 | 5 | Basics | VPCs in two accounts cannot talk by default | Mobile App and Payments accounts; isolation is the default; no route between them | Diagram: two accounts, blocked packet | 1 |
| 8 | 6 | Recap 1 | A VPC is private and isolated by default | Private network with a range; route table = signpost; isolated by default | Rounded tiles | 0.5 |
| 9 | 7 | Peering opener | The mobile app must call Payments to move money | The app's API in one account, Payments in another; two ways to connect them | Story frame | 0.5 |
| 10 | 8 | Peering | A VPC peering joins two VPCs like one network | Private IPs; same or other account; same or other Region; stays on the AWS backbone | Diagram: Mobile App VPC, Payments VPC, peering | 1.5 |
| 11 | new | Peering | Going over the internet works, but exposes Payments | Public address, internet gateway and an open door on both sides; 0.005 USD per public IPv4 per hour and 0.01 USD per GB each way; peering keeps private addresses and never touches the internet | Peering docs, Singapore prices | 1.5 |
| 12 | new | Under the hood | The bridge is not a cable: it lives in AWS hardware | Data center, hall, row of racks, one rack, one server | Isometric zoom chain | 1 |
| 13 | 18 | Under the hood | VPC networking runs on a Nitro card, not your CPU | Nitro card, security chip, hypervisor; the VPC data plane offloaded; ENA is what your instance sees | Isometric server, zoom into the Nitro Card for VPC | 1.5 |
| 14 | 19 | Under the hood | The Nitro card encrypts traffic between peered VPCs, but not through a transit gateway | AES-256-GCM on supported instances; same or peered VPC; not through a load balancer or transit gateway | Nitro security whitepaper | 1 |
| 15 | 9 | Peering | Peering works only once both sides add a route | Mobile App requests, Payments accepts; route in both tables | Diagram, zoom into both route tables | 1.5 |
| 16 | new | Peering | A route opens the road; the security group decides | Stateful, allow rules only, nothing in by default; Payments allows 443 from the app's security group in the other account (same Region); the reporting job on 5432 is refused | Security group docs | 1.5 |
| 17 | 10 | Peering | Overlapping address ranges make peering impossible | Lending took `10.1.0.0/16` like Payments: rejected; plan ranges for every team first | AWS whitepaper | 1 |
| 18 | 11 | Peering | A peering takes three steps: request, accept, route | Mock AWS Console screens in Cloudscape style | Walkthrough | 1.5 |
| 19 | 12 + 20 | Recap 2 | Peering: a private bridge with routes on both sides | Private bridge, no internet; runs on the Nitro card; routes on both sides and the security group at the door; no overlapping ranges | Rounded tiles | 0.5 |
| 20 | 13 | Limits | Peering is not transitive: the app cannot reach Fraud through Payments | The quiz first; the packet stops at Payments; app-Fraud needs its own peering | Diagram: 3 accounts, animated packet | 1.5 |
| 21 | 14 | Limits | A peer cannot borrow your NAT, VPN or Direct Connect | No edge-to-edge routing; Payments' link to core banking is not Mobile App's | re:Post article | 1 |
| 22 | 15 | Limits | Each new team VPC needs a peering to every other | 4 VPCs = 6, 10 = 45, 20 = 190; every route table edited by hand | Mesh drawn line by line | 1.5 |
| 23 | 16 | Limits | AWS calls multi-VPC peering an anti-pattern | Well-Architected REL02-BP04; 50 peerings per VPC, up to 125; notes: AWS SRA allows peering only for fewer than 10 controlled VPCs, and banks avoid it because peering bypasses the central firewall | Well-Architected, quotas page, AWS SRA Network account | 0.5 |
| 24 | 17 | Recap 3 | Peering: not transitive, no shared way out | Not transitive; no shared way out; mesh grows as n(n-1)/2 | Rounded tiles | 0.5 |
| 25 | 21 | Hub opener | The network team builds one hub and shares it with every team | Network account owns the transit gateway; shared to the organization through AWS RAM; each team creates a Transit Gateway attachment in its own account and the Network team accepts it into a hub route table | Story frame, RAM docs | 1 |
| 26 | 22 | Transit Gateway | Transit Gateway: one hub, one attachment per VPC | 10 VPCs = 10 attachments instead of 45 peerings; up to 5000 attachments per Region | Diagram: mesh morphs into hub and spoke | 1.5 |
| 27 | 23 | Transit Gateway | Transit Gateway routes the app to Fraud through the hub | Packet passes through the hub; routing held in one place | Diagram, animated packet through the hub | 1 |
| 28 | 24 | Transit Gateway | Route tables keep dev and prod apart on one hub | Association and propagation; dev cannot reach prod; shared services reach both | Diagram, zoom into two TGW route tables | 1.5 |
| 29 | new | Transit Gateway | One egress VPC gives every team a way out | Every team VPC sends `0.0.0.0/0` to the hub; one NAT gateway per AZ and Network Firewall in one egress VPC; a NAT gateway costs 0.059 USD per hour in Singapore, so fewer of them, against 0.02 USD per GB through the hub | Multi-VPC whitepaper, Singapore prices | 1.5 |
| 30 | new | Hybrid | One VPN or Direct Connect on the hub links core banking to every team | Core banking on premises; one attachment on the hub reaches every VPC; with peering every VPC needs its own link; the Open Banking reference architecture shows this shape | TGW docs, Open Banking reference architecture | 1.5 |
| 31 | new | Hybrid | VPN is up in hours; Direct Connect is private | VPN encrypted over the internet, 1.25 Gbps per standard tunnel; Direct Connect dedicated 1, 10 or 100 Gbps, steady latency, weeks to deliver; Direct Connect first, VPN as backup | VPN and Direct Connect docs, Singapore prices | 1 |
| 32 | new | Bank network | A bank gives every way in and out its own account | Internet inbound, Third-party, Data center and Office network each in their own account, plus a Security account with the inspection VPC; each attaches to the shared hub; own permissions, own logs, small blast radius; AWS SRA puts these VPCs in one Network account, banks split further | AWS SRA Network account, senior banker review 2026-12-11 | 1.5 |
| 33 | new | Bank network | Every way in or out crosses one inspection VPC | Hub route tables send each flow to the inspection VPC first; GWLB spreads flows over third-party firewall VMs and wraps them in GENEVE; appliance mode keeps both directions on the same firewall; AWS Network Firewall is the AWS-native option | AWS SRA, GWLB centralized inspection reference architecture | 1.5 |
| 34 | 25 | Transit Gateway | The hub costs one extra hop and a charge per hour and per gigabyte | Added latency; 0.07 USD per attachment per hour, 0.02 USD per GB, Singapore; inbound security group references work in the same Region | Pricing, TGW docs | 1 |
| 35 | 26 | Recap 4 | One hub for every VPC and the way home | One hub, n attachments; transitive routing with route tables; one way out and one line to the data center | Rounded tiles | 0.5 |
| 36 | 27 | Choose | Peering costs less in dollars; the hub pays back in effort as VPCs grow | Monthly bill of 3 and 10 VPCs with each option, Singapore prices; connections to manage: 3 against 3, 45 against 10 | `content/research/pricing-singapore.md` | 1.5 |
| 37 | 28 | Choose | Count your VPCs, check the traffic, then pick | Decision table: VPC count, transit need, shared egress or on premises, a bank that inspects every flow, cost | When-to-pick table | 1.5 |
| 38 | new | Q&A | Questions? | The talk's icons around the word | - | 0 |
| 39 | 29 | Closing | Thank you for staying connected through every hop | Thank-you line; GitHub and LinkedIn QR codes | FCAJ closing slide | 1 |

Total: 43 minutes before questions.

## Story frames

The opening and the part openers show the bank, never an everyday analogy; the technical slides speak in AWS architecture diagrams.

| Frame | Technical meaning | Slides |
|---|---|---|
| A student's lab: one account box holding one VPC | The single-account habit | 2 |
| SkyBank's account boxes, one per team, each with its pipeline | Multi-account organization | 3 |
| The app's account calling the Payments account | Two VPCs in two accounts that must talk | 9 |
| The network team's account holding one hub, shared to every team | Transit Gateway shared through AWS RAM | 25 |
| The bank's edge accounts around the hub, one per way in or out, and the Security account in the middle of every flow | Per-edge accounts and central inspection | 32, 33 |
| Signpost | Route table | 6, 15, 28 (spoken only) |
| Door guard | Security group | 16 (spoken only) |

## Visual outline

Round 5. Shared figures keep their colour, size and place between neighbouring slides: the account boxes of slide 3 return as the account labels on every diagram; Mobile App (left, green VPC border) and Payments (right) keep their places from slide 7 to slide 17; Fraud joins at the bottom on slide 20; the mesh of slide 22 is the figure that morphs into the hub on slide 26; the hub of slide 26 is the figure slides 27 to 30 build on. Beats are the fragments, in order; F1 is the opening rest state.

| Slide | Visual | Story | Beats | Ambient | Background |
|---|---|---|---|---|---|
| 1 | Cover: title, presenter name and role, event line | none | none | background arc settles | `arc-glow.svg` |
| 2 | One AWS account box, one VPC inside, an EC2 "app" and an RDS "database" side by side; a laptop labelled "your lab" | Lab | F1 account box and VPC; F2 app and database enter; F3 line "Normal while learning" | packet between app and database | bloom |
| 3 | The lab box of slide 2 shrinks to the corner; five account boxes appear in a row (Mobile App, Payments, Fraud, Lending, Data), each with its team icon and a small pipeline strip under it; a single crowded "shared account" with crossed pipelines fades in and out as the counter-example | SkyBank | F1 five team accounts; F2 each pipeline lights and ships on its own; F3 the shared account: two pipelines collide, "conflicts"; F4 "Today: how their networks talk" | pipelines pulse in turn | bloom |
| 4 | AWS diagram built up: AWS Cloud, Region, VPC `10.0.0.0/16`, two AZ boxes, one subnet each, an EC2 instance labelled "your app"; the camera zooms into the CIDR label itself, no separate line of text | none | F1 AWS Cloud and Region; F2 VPC box draws its border, CIDR appears; F3 subnets in two AZs; F4 the instance enters, labelled "your app"; F5 zoom into `10.0.0.0/16`, it glows | none | slate |
| 5 | Continues from the zoomed CIDR: `10.0.0.0/16` splits into four octets, then into 32 bit cells; the first 16 cells lock (orange), the last 16 stay free; a counter counts 2^16 = 65,536; a table of `/16`, `/20`, `/24`, `/28` with their counts; a subnet `10.0.1.0/24` with 5 cells struck "kept by AWS" | none | F1 the address in four octets; F2 the 32 bits, 16 locked, counter 65,536; F3 table of prefix lengths; F4 subnet with 5 kept addresses, "VPC: `/16` to `/28`" | free bits flicker | slate |
| 6 | Same diagram as slide 4, moved left; a route table card slides in on the right; zoom into its rows; `0.0.0.0/0` shows its 32 cells all free | Signpost (spoken) | F1 diagram from slide 4; F2 route table card with `10.0.0.0/16 -> local`; F3 row `0.0.0.0/0 -> igw` highlighted, its bit strip shows no locked bit: "matches everything", internet gateway icon enters and a packet goes out; F4 "the most specific route wins" | packet loop out to the internet gateway | slate |
| 7 | Two account boxes (Mobile App, Payments), a VPC in each (`10.0.0.0/16`, `10.1.0.0/16`); a packet leaves the app towards Payments and stops at the account border with a red block | Mobile App, Payments | F1 both accounts and VPCs; F2 packet travels and bounces at the border; F3 "no route between them" with both route tables showing only `local` | packet bounce loop | slate |
| 8 | Recap: three rounded tiles - VPC icon with `/16` "Your private network", router icon "Route table = signpost", lock on two boxes "Isolated by default" | none | F1 tiles rise in one by one at rest | none | `aurora-teal.svg` |
| 9 | Story frame: phone with the bank app, a "Transfer" button pressed; an arrow from the Mobile App account to the Payments account with a question mark; two faint candidate paths, one over a cloud labelled "internet", one straight and private | Mobile App, Payments | F1 phone and the two accounts; F2 the call arrow with "?"; F3 the two candidate paths | the transfer button pulses | bloom |
| 10 | Slide 7 figure reused: Mobile App VPC and Payments VPC; a peering connection icon in the middle, a line draws between the VPCs; chips "private IPs", "same or other account", "same or other Region", "stays on the AWS backbone" | Mobile App, Payments | F1 two VPCs; F2 peering line draws with the peering icon; F3 the four chips enter one by one | packets flow both ways along the peering line | slate |
| 11 | Split: left the internet path - each VPC gains an internet gateway, a public IP and a security group open to the internet; the packet leaves through the internet cloud and comes back in; warning chips "public address", "door open to the world", "paid per GB"; right the peering path - private IPs, no gateway, a short line | Mobile App, Payments | F1 internet path drawn; F2 the warning chips, a stranger's packet knocks at Payments' public door; F3 peering path with "private, never on the internet" | stranger packets knock on the left | sweep |
| 12 | Isometric zoom chain, one continuous camera: an AWS data center building on a campus; the roof lifts into a hall of rack rows; the camera flies down one row; stops at one rack with blinking units; one server slides out of the rack | none | F1 the data center building; F2 the hall of rack rows; F3 one row; F4 one rack; F5 one server slides out | rack LEDs blink, cool air lines drift | violet with `cubes.svg` |
| 13 | The server of slide 12, lid open, isometric: chassis, CPU and memory, three Nitro cards, the security chip; camera zooms into the Nitro Card for VPC; label "VPC data plane runs here"; ENA arrow to the instance | none | F1 isometric server; F2 parts labelled: host CPU "yours", Nitro cards, security chip; F3 zoom into the Nitro Card for VPC, "VPC data plane"; F4 ENA arrow: "what your instance sees" | slow light pulse along the card traces | violet |
| 14 | Three paths from the same Nitro card: same VPC (lock, green), peered VPC (lock, green), through a transit gateway (no lock, grey) | none | F1 same VPC encrypted; F2 peered VPC encrypted; F3 through the transit gateway: not encrypted by the card | packets with a lock on the green paths | violet |
| 15 | Slide 10 figure; both route tables zoom in under their VPC; the row `10.1.0.0/16 -> pcx-1a2b` appears in Mobile App, `10.0.0.0/16 -> pcx-1a2b` in Payments; packet crosses only after both rows exist | Signpost (spoken) | F1 figure with peering line, packet stuck; F2 request from Mobile App, accept by Payments; F3 route added in Mobile App, packet still returns blocked; F4 route added in Payments, packet makes the round trip | round trip loop after F4 | slate |
| 16 | Slide 15 figure, zoom into Payments: a security group box (red dashed, as AWS draws it) around the Payments API and its database; inbound rules card: `443 from 111122223333/sg-mobile-api`, the account number first because the app lives in another account; two packets from Mobile App: the API call on 443 passes, the reporting job on 5432 is stopped at the security group line | Door guard (spoken) | F1 security group box drawn around Payments; F2 rules card, "allow rules only, nothing in by default"; F3 API call on 443 passes; F4 reporting job on 5432 refused, "peering and routes were not enough" | API call loop through the open rule | slate |
| 17 | Lending account joins with `10.1.0.0/16`, the same label as Payments; the peering line tries to draw and snaps with a red "rejected"; Lending re-labels to `10.3.0.0/16` and the line connects; a small plan table of every team's range appears | Lending, Payments | F1 two identical CIDRs; F2 line snaps, "overlap"; F3 Lending re-labelled, line connects, team range table: "plan ranges first" | none | slate |
| 18 | Walkthrough: three mock console panels in Cloudscape style (Create peering connection form, Accept request dialog, Edit routes table), one after another; a cursor clicks the primary button | none | F1 panel 1 "Request"; F2 panel 2 "Accept"; F3 panel 3 "Route" | cursor moves between fields | slate |
| 19 | Recap: four tiles - peering icon "Private bridge, no internet", card "Runs on the Nitro card", route rows and a shield "Routes both sides, security group at the door", two overlapping circles "No overlapping ranges" | none | F1 tiles at rest | none | `aurora-green.svg` |
| 20 | Three accounts: Mobile App, Payments, Fraud; peerings app-Payments and Payments-Fraud; question "Can the app reach Fraud?"; a packet from the app arrives at Payments and stops; a dashed app-Fraud peering appears as the answer | Mobile App, Payments, Fraud | F1 three VPCs and two peerings, question on screen; F2 packet stops at Payments with "not transitive"; F3 dashed app-Fraud peering: "needs its own peering" | none | slate |
| 21 | Payments VPC with a NAT gateway, an internet gateway and a VPN to the core banking data center; peered Mobile App VPC; the app's packet aims for each way out in turn and is blocked at Payments' edge | Payments, core banking | F1 Payments with NAT, IGW and VPN, app peered; F2 packet to the internet blocked; F3 packet to core banking blocked, "no edge-to-edge routing: no NAT, no IGW, no VPN, no Direct Connect" | none | slate |
| 22 | Full mesh drawn line by line with team labels: 4 VPCs (6 lines), then 10 (45 lines), then 20 (190 lines) with a big counter | SkyBank grows | F1 4 VPCs, 6 lines, counter 6; F2 10 VPCs, counter 45; F3 20 VPCs, counter 190, formula `n(n-1)/2` | none | sweep |
| 23 | One big quote card: "Well-Architected REL02-BP04: peering more than two VPCs is an anti-pattern", with quota chips "50 per VPC, up to 125" | none | F1 quote; F2 quota chips | none | navy |
| 24 | Recap: three tiles - three VPCs with a broken middle "Not transitive", blocked gateway "No shared way out", tangle of lines "Mesh grows as n(n-1)/2" | none | F1 tiles at rest | none | `aurora-magenta.svg` |
| 25 | Story frame: the Network account in the centre holding a Transit Gateway icon; a RAM share card "shared with: SkyBank organization"; the team accounts around it each draw one attachment line to the hub | Network team | F1 Network account and the hub; F2 RAM share card; F3 each team attaches, one line each, a Transit Gateway attachment icon on every line, label "TGW attachment" | attachment lines pulse | bloom |
| 26 | The 10-VPC mesh of slide 22 morphs: the 45 lines collapse into 10 spokes to the Transit Gateway in the centre; counter 45 to 10 | none | F1 mesh of 10 VPCs, counter 45; F2 morph to hub and spoke, counter 10 attachments; F3 chip "up to 5000 attachments per Region" | none | slate |
| 27 | Hub figure with Mobile App, Payments, Fraud; a packet from the app goes into the hub and out to Fraud; one route table at the hub highlighted | Mobile App, Fraud | F1 hub with three VPCs; F2 packet app to hub to Fraud, "transitive"; F3 hub route table zooms in: routes held in one place | packet loop app to Fraud | slate |
| 28 | Hub with dev VPCs, prod VPCs and a shared-services VPC; two TGW route tables (dev, prod); association and propagation lines; dev packet to prod blocked, both reach shared | none | F1 hub with three groups; F2 dev route table zooms in; F3 prod route table; F4 dev to prod blocked, both reach shared services | none | slate |
| 29 | Five team VPCs, each with its own NAT gateway and a NAT counter; the NATs fade, one egress VPC (Network account) appears at the hub with two NAT gateways, an AWS Network Firewall and the internet gateway; a packet from Fraud goes hub, firewall, NAT, internet | Network team, Fraud | F1 every team with its own NAT, counter; F2 NATs removed, egress VPC appears, every team's `0.0.0.0/0 -> hub`; F3 packet through the firewall and out; F4 trade-off chip: "fewer NAT gateways, 0.02 USD per GB through the hub" | packet loop out through the egress VPC | slate |
| 30 | The hub figure; left, the bank's data center (corporate data center box) with core banking `172.16.0.0/16`; first the peering world: each team VPC would need its own link home (five dashed lines, crossed); then one attachment from the data center to the hub; Payments' packet reaches core banking; the hub route table shows `172.16.0.0/16 -> vpn` | Core banking | F1 the data center and core banking; F2 five per-VPC links, crossed: "peering cannot share one"; F3 one attachment on the hub; F4 Payments to core banking through the hub, route row zooms in | packet loop Payments to core banking | slate |
| 31 | Two lanes from the data center to the hub: top a VPN tunnel over the internet cloud (lock, "encrypted, set up in hours", chip "1.25 Gbps per tunnel"); bottom a Direct Connect line through a colocation (chips "1, 10, 100 Gbps", "steady latency, weeks to deliver"); then both together: Direct Connect primary, VPN dashed as backup, label "hybrid cloud" | Core banking | F1 VPN lane; F2 Direct Connect lane; F3 primary and backup together | packets on the active lane | sweep |
| 32 | The Network account with the hub in the centre and the team accounts attached (look of slide 25); four edge accounts (Internet inbound, Third-party, Data center, Office network), each with its icon and one attachment line; a Security account with the inspection VPC; chips "own permissions", "own logs", "small blast radius" | Network team | F1 hub and team accounts; F2 the four edge accounts enter and attach one by one; F3 the Security account attaches, "every flow passes here"; F4 the three chips | attachment lines pulse | slate |
| 33 | The four edges stacked on the left, the hub in the centre, the inspection VPC with a TGW attachment subnet, a GWLB endpoint, the Gateway Load Balancer and three firewall VMs, the team VPCs on the right | Third-party, Payments | F1 the figure; F2 a Third-party packet enters the hub and goes through the GWLB endpoint, the GWLB and one firewall VM ("GENEVE"); F3 the packet returns through the hub to Payments; F4 chip "Appliance mode: both directions through the same firewall" | packet loop edge, hub, inspection, hub, Payments | slate |
| 34 | Split: left the extra hop (app to hub to Payments against app to Payments), right the price card "0.07 USD per attachment per hour, 0.02 USD per GB, Singapore" | none | F1 hop comparison; F2 price card; F3 note "inbound security group references work, same Region" | none | sweep |
| 35 | Recap: three tiles - hub icon "One hub, one attachment per VPC", arrow through hub with two tables "Transitive, separated by route tables", gateway and building "One way out, one line home" | none | F1 tiles at rest | none | `aurora-teal.svg` |
| 36 | Two-column comparison for 3 and 10 VPCs: monthly bill (peering 10 USD, hub 183 USD; peering 10 USD, hub 541 USD) and connections to manage (3 against 3; 45 against 10) | none | F1 3 VPCs: bill and connections; F2 10 VPCs: bill and connections; F3 takeaway "pay in dollars or pay in effort" | none | navy |
| 37 | Decision table: rows "2 or 3 VPCs, no transit" -> peering; "many VPCs or transit needed" -> Transit Gateway; "separate dev and prod" -> Transit Gateway route tables; "shared way out or your own data center" -> Transit Gateway; "a bank: every flow must be inspected" -> Transit Gateway first | none | F1 table header; F2 row 1; F3 row 2; F4 row 3; F5 row 4; F6 row 5 | none | navy |
| 38 | "Questions?" large in the centre; the talk's icons (VPC, peering, Nitro card, security group, Transit Gateway, NAT gateway, VPN, Direct Connect) on two slow orbits around it; small question bubbles rise and fade between the orbits | none | none | orbits turn, bubbles rise | bloom |
| 39 | Closing: white "Thank you", then "for staying connected through every hop", QR codes for LinkedIn and GitHub | none | none | background sweep settles | `light-sweep.svg` |

## Build guideline

- Diagrams follow the AWS architecture style: group boxes with the official group icon in the top-left corner, service and resource icons from `slide/assets/aws-icons/` used unaltered, labels at least 40 px; Availability Zones are dashed boxes because AWS ships no AZ icon; a security group is a red dashed box, as AWS draws it.
- Icons to add from the official AWS Architecture Icons package before the build: AWS account group, corporate data center group, Site-to-Site VPN, customer gateway, Direct Connect, AWS Network Firewall, AWS Resource Access Manager, RDS, Gateway Load Balancer, Firewall (general).
- Colours: VPC border `#7aa116`, Transit Gateway `#8c4fff`, packets AWS orange `#ff9900`, blocked red `#ff5c5c`, allowed green `#3ddc84`; text white on the FCAJ backgrounds.
- Motion: draw, then zoom: a diagram enters part by part as the presenter names each part, then the camera scales into the part that carries the claim. A packet moves along the path in the flow direction. A figure reused on the next slide keeps its place and colour.
- Every tween uses `fromTo` in the slide's registered timeline, so a seek lands on the same frame; fragment F<k> is the time beat k reaches rest. A slide script opens each click with `beat(k)`, and `scripts/derive-holds.mjs` measures F<k> from where that beat's last tween ends; no fragment time is typed (VPC-D20).
- Every slide with something to move carries an ambient loop in `NN.live.js` (VPC-D23).
- Recaps use the shared rounded tiles (`.sm-tiles`, `.sm-tile`): one drawing and one short line per tile.
- Text the audience reads is at least 40 px; kicker, copyright and page number are brand chrome.

## Outline rounds

| Round | Change | Accepted |
|---|---|---|
| 1 | First full outline, 29 slides | Yes, 2026-12-09 |
| 3 | Titles shortened to one line or two even lines after the presenter asked that no title leave a word alone on its last line; each keeps its claim (slides 3, 4, 5, 8, 9, 13, 14, 15, 16, 22, 23, 24, 25) and the five recaps get a claim instead of "Part N in three tiles" (slides 6, 12, 17, 20, 26) | Yes, 2026-12-10 |
| 2 | Slide 27 claim changed: Singapore prices show peering cheaper than Transit Gateway at 3 and at 10 VPCs (1,000 GB a month), so "the hub pays for itself" was false on the bill | Yes, 2026-12-10 |
| 4 | Story changed to SkyBank's team accounts (VPC-D24); everyday openers dropped; new slides 2, 5, 11, 12, 16, 29, 30, 31, 36; Nitro moved into the peering part after slide 11; the Nitro recap folded into recap 2; 40 minutes, 37 slides; the security group claim of round 3 slide 25 corrected | Yes, 2026-12-10; the AWS RAM share stays one beat of slide 25, no deep dive (VPC-D30) |
| 5 | Senior banker review: slide 25 shows a Transit Gateway attachment in each team account; new slide 32 (one account per way in and out of the bank) and slide 33 (central inspection VPC with GWLB and third-party firewall VMs); slide 23 notes and slide 37 row 5 give the bank reason to skip peering; the closing line becomes a thank-you; 43 minutes, 39 slides | Yes, 2026-12-11 |
| 6 | Ten titles take the shorter one-line wording already on the built slides (5, 7, 11, 13, 16, 18, 29, 31, 35, 37) | Yes, 2026-12-11, with the deck (VPC-D35) |

## Script

Spoken English for one presenter, about 43 minutes before questions. Each slide opens at its first step without a click; every "Click" line is one press of the right arrow, and the press after the last step moves to the next slide. The build copies each slide's section into its presenter notes (VPC-D6); the Vietnamese speaker script `speaker/script.vi.md` follows these sections one to one (VPC-D11).

### Slide 1 - VPC Peering & Transit Gateway: Connecting the Sky

About 30 seconds. One step.

- **On entry:** Hello everyone, I am Khiem. In the next forty minutes we connect the sky: how separate networks on AWS talk to each other privately, with VPC Peering and with Transit Gateway. By the end you will look at a diagram of many VPCs, pick one of the two, and explain why.

### Slide 2 - In your labs, everything lives in one account and one VPC

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** Let us start from your labs. You open one AWS account, you create one VPC, and everything goes inside it.
- **Click 1:** Your app and your database sit side by side in the same VPC, so they reach each other with no extra work. One network, nothing to connect.
- **Click 2:** And that is completely normal while you are learning. But it is not how a company runs. Let me show you a bank.

### Slide 3 - A bank gives every team its own AWS account

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Meet SkyBank, a fictional bank we follow for the whole talk. Its engineers are split into teams: Mobile App, Payments, Fraud, Lending, Data. Each team owns one part of the business, and each team owns its own AWS account - its own space on AWS, with its own bill and its own permissions.
- **Click 1:** Each team also has its own pipeline, and each pipeline ships on its own schedule. An account is the boundary for isolation, for access and for billing. If something breaks in Fraud, the damage stays in Fraud: a small blast radius.
- **Click 2:** Compare that with one shared account: two teams deploy at the same time, change the same resources, and step on each other. Conflicts, and nobody knows who owns what.
- **Click 3:** So every team gets its own account and its own VPC. But the teams still need to call each other. Today's question: how do their networks talk?

### Slide 4 - Your app already lives in a private network: a VPC

About 1.5 minutes. Five steps: on entry, then 4 clicks.

- **On entry:** First, a quick refresher on the pieces you already use. Here is the AWS Cloud, and inside it one Region, Singapore for this talk.
- **Click 1:** Inside the Region, a VPC: a Virtual Private Cloud. It is your private network, and it has an address range, here 10.0.0.0/16. We call that range a CIDR block.
- **Click 2:** The VPC is split into subnets, and each subnet lives in one Availability Zone - one data center group. Two zones here, one subnet in each.
- **Click 3:** And your app, an EC2 instance or a container, sits inside one of those subnets. Every time you deployed something, it landed in a VPC like this, even if someone else built it.
- **Click 4:** Let us zoom into that label, 10.0.0.0/16. What does the slash 16 actually mean?

### Slide 5 - The slash number says how many addresses you get

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** An IPv4 address is four numbers, called octets: 10, 0, 0, 0.
- **Click 1:** Each octet is 8 bits, so the address is 32 bits. The number after the slash says how many leading bits are locked. Slash 16 locks the first 16 bits, and leaves 16 bits free. Two to the power of 16 is 65,536 addresses.
- **Click 2:** The more bits you lock, the fewer addresses you get: slash 20 gives 4,096, slash 24 gives 256, slash 28 only 16. A VPC can be anything between slash 16 and slash 28.
- **Click 3:** One detail people forget: AWS keeps 5 addresses in every subnet for itself. A slash 24 subnet gives you 251 usable addresses, not 256. Keep this in mind, because address ranges come back later and they will bite us.

### Slide 6 - The route table decides where packets leave a subnet

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Back to our VPC. Who decides where a packet goes next?
- **Click 1:** The route table. Think of it as the signpost of the subnet. The first row says 10.0.0.0/16 goes to local: anything inside the VPC stays inside.
- **Click 2:** The second row is 0.0.0.0/0. Look at the bits: none of them is locked, so it matches every address. Anything not matched elsewhere goes to the internet gateway, and that is how your app reaches the internet.
- **Click 3:** When two rows match, the most specific one wins - the one with more locked bits. So traffic to 10.0.0.0/16 still stays local, even though 0.0.0.0/0 also matches it.

### Slide 7 - VPCs in two accounts cannot talk by default

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** Now two SkyBank teams: Mobile App with 10.0.0.0/16 on the left, Payments with 10.1.0.0/16 on the right. Two accounts, two VPCs.
- **Click 1:** The app sends a packet to Payments. It stops at the border. Out of the box, a VPC is an island.
- **Click 2:** Look at both route tables: each one knows only its own range, local. There is no route to the other side. Something must connect them.

### Slide 8 - A VPC is private and isolated by default

About 30 seconds. One step.

- **On entry:** Three things to keep from the basics. A VPC is your private network with an address range. The route table is the signpost. And isolation is the default: two VPCs do not talk until you connect them.

### Slide 9 - The mobile app must call Payments to move money

About 30 seconds. Three steps: on entry, then 2 clicks.

- **On entry:** Part two. A SkyBank customer opens the app and presses Transfer.
- **Click 1:** That press means the Mobile App account must call the Payments API in another account. How does the call get there?
- **Click 2:** Two ways. Out over the public internet, or a straight, private path between the two VPCs. Let us look at the private one first.

### Slide 10 - A VPC peering joins two VPCs like one network

About 1.5 minutes. Three steps: on entry, then 2 clicks.

- **On entry:** Here are the two VPCs again, each app with its private IP address.
- **Click 1:** A VPC peering connection is a private bridge between two VPCs. Once it is built, the two VPCs talk as if they were one network, using private IP addresses.
- **Click 2:** Packets now cross both ways. Four properties to remember: it uses private IPs; it works within one account or across two accounts; within one Region or across Regions; and the traffic stays on the AWS backbone, it never goes out to the public internet.

### Slide 11 - Going over the internet works, but exposes Payments

About 1.5 minutes. Three steps: on entry, then 2 clicks.

- **On entry:** But why not just use the internet? It does work. Each VPC needs an internet gateway, the Payments API needs a public IP address, and its security group must be open to the internet.
- **Click 1:** And that is the problem. Payments now has a public address and an open door. Anyone on the internet can knock, not just our app. It also costs money: in Singapore, 0.005 dollars per public IPv4 address per hour, and 0.01 dollars per gigabyte in each direction.
- **Click 2:** With peering, the call keeps private addresses, needs no gateway and never touches the internet. Private, and simpler. But what is this bridge, physically?

### Slide 12 - The bridge is not a cable: it lives in AWS hardware

About 1 minute. Five steps: on entry, then 4 clicks.

- **On entry:** There is no cable between your two VPCs. Let us go and look. This is an AWS data center on its campus.
- **Click 1:** Lift the roof: a hall full of rows of racks.
- **Click 2:** We drop down to the end of one row.
- **Click 3:** We fly down the row and stop at one rack.
- **Click 4:** And one server slides out. Your peering is software running on servers like this one. Let us open it.

### Slide 13 - VPC networking runs on a Nitro card, not your CPU

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** This is the server, lid open. AWS builds its servers on the Nitro System.
- **Click 1:** Three kinds of parts matter. The host CPU and memory: that is what you rent, your instance. The Nitro cards. And the Nitro security chip. A thin Nitro hypervisor sits on top.
- **Click 2:** Zoom into this one: the Nitro Card for VPC. The VPC data plane - the part that actually moves the packets - runs here, on the card, not on your CPU. So routing, security groups and peering do not steal cycles from your app.
- **Click 3:** What your instance sees is a network interface called ENA, the Elastic Network Adapter. Behind it, this card does the work.

### Slide 14 - The Nitro card encrypts traffic between peered VPCs, but not through a transit gateway

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** The card does one more thing. On supported instance types, traffic between two instances in the same VPC is encrypted automatically, with AES-256-GCM, and with no performance cost.
- **Click 1:** The same is true between peered VPCs: the card encrypts across the bridge.
- **Click 2:** But if traffic passes through a transit gateway, or a load balancer, the card does not encrypt it. Remember this one: it is a small point in favour of peering when we compare later.

### Slide 15 - Peering works only once both sides add a route

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Back to the bridge. Building it is not enough: here the packet is still stuck.
- **Click 1:** First, the Mobile App account requests the peering, and the Payments account accepts it. Two accounts, so both must agree. The line turns solid.
- **Click 2:** Then Mobile App adds a route: 10.1.0.0/16 goes to the peering, pcx-1a2b. The packet crosses, but the answer cannot come back.
- **Click 3:** Payments adds the route back: 10.0.0.0/16 to the same peering. Now the round trip works. Routes on both sides, every time.

### Slide 16 - A route opens the road; the security group decides

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Is that enough? Not yet. Around the Payments API and its database there is a security group, the red dashed box. Think of it as the door guard of each instance.
- **Click 1:** A security group is stateful, it holds allow rules only, and by default it lets nothing in. Payments writes one rule: allow port 443 from the app's security group. Because the app lives in another account, the account number comes first, then the group ID. This works across a peering in the same Region.
- **Click 2:** The API call on 443 passes.
- **Click 3:** But a reporting job from the same VPC tries port 5432, the database. Refused. The peering is there, the routes are there, and still the door guard says no. Route opens the road; the security group decides who gets in.

### Slide 17 - Overlapping address ranges make peering impossible

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** A new team joins: Lending. When they created their VPC, they picked 10.1.0.0/16 - exactly the same range as Payments.
- **Click 1:** They try to peer with Payments: rejected. Two VPCs whose address ranges overlap cannot be peered, because a packet to 10.1.0.5 would not know which side to go to.
- **Click 2:** Lending rebuilds on 10.3.0.0/16, and the line connects. The lesson: plan the address range of every team before anyone builds. Remember slide 5? This is where it bites.

### Slide 18 - A peering takes three steps: request, accept, route

About 1.5 minutes. Three steps: on entry, then 2 clicks. Skip the detail when short on time.

- **On entry:** Here is what it looks like in the console. In the Mobile App account: VPC, Peering connections, Create. You choose your VPC, the other account's ID, the other VPC, and you click Create.
- **Click 1:** In the Payments account, the request shows up as pending. Someone in Payments clicks Accept. Without this, nothing happens.
- **Click 2:** Last, the routes, on both sides, as we just saw. Request, accept, route. Three steps.

### Slide 19 - Peering: a private bridge with routes on both sides

About 30 seconds. One step.

- **On entry:** Four things to keep from part two. Peering is a private bridge, no internet. It runs on the Nitro card. It needs routes on both sides and the security group at the door. And the ranges must not overlap. So far, peering looks perfect. Let us see where it stops.

### Slide 20 - Peering is not transitive: the app cannot reach Fraud

About 1.5 minutes. Five steps: on entry, then 4 clicks.

- **On entry:** A quiz. Mobile App is peered with Payments. Payments is peered with Fraud. Can the app reach Fraud? Think for a second. Hands up if you say yes.
- **Click 1:** The app reaches Payments, fine. Payments reaches Fraud, fine.
- **Click 2:** Now the app sends to Fraud through Payments, and the packet stops at Payments.
- **Click 3:** Look closely: this is where it stopped. A peering carries traffic only between its own two VPCs. It is not transitive: passing through one network to reach another is not allowed.
- **Click 4:** If the app needs Fraud, it needs its own peering, this dashed line. Keep that in mind; it adds up fast.

### Slide 21 - A peer cannot borrow your NAT, VPN or Direct Connect

About 1 minute. Four steps: on entry, then 3 clicks.

- **On entry:** Second limit. Payments has a NAT gateway, an internet gateway, and a VPN link to core banking in the bank's own data center. Mobile App is peered with Payments.
- **Click 1:** The app tries to go out to the internet through Payments' NAT gateway. Stopped.
- **Click 2:** It tries to reach core banking through Payments' VPN. Stopped too.
- **Click 3:** The rule is called no edge-to-edge routing: a peer cannot borrow your way out - no NAT, no internet gateway, no VPN, no Direct Connect. Each VPC needs its own.

### Slide 22 - Each new team VPC needs a peering to every other

About 1.5 minutes. Three steps: on entry, then 2 clicks.

- **On entry:** Third limit, and the biggest. SkyBank grows. With four team VPCs, for everyone to reach everyone, you need six peerings.
- **Click 1:** Ten VPCs: forty-five peerings.
- **Click 2:** Twenty VPCs: one hundred ninety. The formula is n times n minus one, over two. And every one of these lines needs routes added by hand, on both sides. This is called a full mesh, and nobody wants to run it.

### Slide 23 - AWS calls multi-VPC peering an anti-pattern

About 30 seconds. Two steps: on entry, then 1 click.

- **On entry:** AWS says it too. The Well-Architected Framework, REL02-BP04, lists using VPC peering to connect more than two VPCs as an anti-pattern.
- **Click 1:** There is also a hard limit: 50 peerings per VPC by default, up to 125. The AWS Security Reference Architecture allows peering only for fewer than ten VPCs that are controlled and secured. And real banks rarely use peering at all: a peering is a direct bridge, so its traffic never passes the central firewall a bank wants on every flow. Keep that last point; it comes back.

### Slide 24 - Peering: not transitive, no shared way out

About 30 seconds. One step.

- **On entry:** The limits of peering in three tiles. Not transitive: the app cannot reach Fraud through Payments. No shared way out: no borrowing NAT, VPN or Direct Connect. And a mesh grows as n times n minus one over two. We need something in the middle.

### Slide 25 - The network team builds one hub and shares it with every team

About 1 minute. Four steps: on entry, then 3 clicks.

- **On entry:** Part four. SkyBank creates one more team: the Network team, with its own Network account. In it they build one hub: an AWS Transit Gateway.
- **Click 1:** They share the hub with the whole SkyBank organization through AWS Resource Access Manager, RAM. Every team account can now see it.
- **Click 2:** Each team creates a Transit Gateway attachment for its VPC, in its own account - this icon on each line. An attachment is simply a VPC's connection to the hub.
- **Click 3:** And the Network team accepts each attachment and puts it in a hub route table. Only the owner of the hub decides the routing. Teams plug in; the Network team controls the traffic.

### Slide 26 - Transit Gateway: one hub, one attachment per VPC

About 1.5 minutes. Three steps: on entry, then 2 clicks.

- **On entry:** Remember the mesh of ten VPCs? Forty-five peerings.
- **Click 1:** Put a Transit Gateway in the middle, and the forty-five lines collapse into ten spokes. One attachment per VPC. Add an eleventh team: one more attachment, not ten more peerings.
- **Click 2:** And it scales: up to five thousand attachments per Region.

### Slide 27 - Transit Gateway routes the app to Fraud via the hub

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** Our quiz again: Mobile App, Payments and Fraud, each attached to the hub.
- **Click 1:** The app sends to Fraud. The packet goes into the hub, and out to Fraud. That is transitive routing - exactly what peering could not do.
- **Click 2:** And all the routes live in one place: the hub route table. Change it once, not in every VPC.

### Slide 28 - Route tables keep dev and prod apart on one hub

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** "But if everything connects to one hub, can dev reach prod?" Good question. Here are dev VPCs, prod VPCs and a shared services VPC on the same hub.
- **Click 1:** The hub can hold several route tables. Two words: association says which table a VPC uses; propagation says which routes a table learns. The dev table learns dev and shared services.
- **Click 2:** The prod table learns prod and shared services.
- **Click 3:** So a dev packet to prod is blocked - there is no route - but both dev and prod reach shared services. One hub, separate worlds.

### Slide 29 - One egress VPC gives every team a way out

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Remember, peering could not share a way out. Today every team pays for its own NAT gateway - the shared way out to the internet for private instances. Count them, and remember each costs 0.059 dollars per hour in Singapore, per Availability Zone.
- **Click 1:** With the hub, every team sends 0.0.0.0/0 to the Transit Gateway. The Network team runs one egress VPC with one NAT gateway per Availability Zone, a firewall, and the internet gateway.
- **Click 2:** A packet from Fraud goes into the hub, through the firewall, through the NAT, and out. One place to watch and control what leaves the bank.
- **Click 3:** It is a trade-off, not a rule: fewer NAT gateways, but every gigabyte through the hub costs 0.02 dollars. A VPC with huge traffic can still be cheaper with its own NAT.

### Slide 30 - One hub link joins core banking to every team

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Now the bank's own data center. Core banking - accounts, balances - still runs on premises, on 172.16.0.0/16.
- **Click 1:** With peering, there is no edge-to-edge routing, so every team VPC would need its own link home. Five teams, five links. Crossed out.
- **Click 2:** With the hub, the data center connects once, with one attachment.
- **Click 3:** Payments' packet goes into the hub and reaches core banking. The hub route table has one row: 172.16.0.0/16 goes to the VPN. One link, every team. AWS's Open Banking reference architecture shows exactly this shape.

### Slide 31 - VPN is up in hours; Direct Connect is private

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** Two ways to build that link. First, a Site-to-Site VPN: an encrypted tunnel over the internet. You can set it up in hours, up to 1.25 gigabits per second per tunnel.
- **Click 1:** Second, Direct Connect: a private line from your data center into AWS, through a colocation site. 1, 10 or 100 gigabits, steady latency, but it takes weeks to deliver.
- **Click 2:** Banks usually run both: Direct Connect as the main line, VPN as the backup. Together, that is a hybrid cloud.

### Slide 32 - A bank gives every way in and out its own account

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Let us zoom out to how a real bank builds this. Here is the hub in the Network account, with the team accounts attached, as before.
- **Click 1:** A bank goes further: every way in or out of the bank gets its own account. Internet inbound - customers coming in. Third-party - partners and vendors. Data center. Office network. Each attaches to the hub.
- **Click 2:** And one more: the Security account, with the inspection VPC. Every flow passes through here.
- **Click 3:** Why separate accounts? Own permissions, own logs, small blast radius. AWS's Security Reference Architecture puts these VPCs in one Network account; banks often split each edge into its own. A senior banker who reviewed this talk confirmed this shape.

### Slide 33 - Every way in or out crosses one inspection VPC

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Inside the inspection VPC: an attachment subnet, a Gateway Load Balancer endpoint, the Gateway Load Balancer, and a row of firewall virtual machines from a third-party vendor.
- **Click 1:** A packet from a third-party partner enters the hub. The hub's route table sends it to the inspection VPC first: through the endpoint, the load balancer, into one firewall. The load balancer wraps the packet in GENEVE, so the firewall still sees the original source and destination.
- **Click 2:** If the firewall allows it, the packet goes back through the hub, and on to Payments.
- **Click 3:** One setting matters: appliance mode on the attachment. It keeps both directions of a flow on the same firewall; without it, the reply can hit another firewall that never saw the request, and get dropped. If you prefer AWS-native, AWS Network Firewall fits the same spot. And now you see why banks skip peering: a peering would go around this whole VPC.

### Slide 34 - The hub costs one extra hop and a charge per hour and per gigabyte

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** Nothing is free. Peering goes straight from the app to Payments; the hub adds one hop in the middle, a little extra latency.
- **Click 1:** And it costs money: in Singapore, 0.07 dollars per attachment per hour, plus 0.02 dollars per gigabyte sent into the hub. Peering is free to create, and free for data in the same Availability Zone.
- **Click 2:** One good news item: since 2024, inbound security group rules can reference a group across the hub, in the same Region, once the option is on at the gateway and at the attachment.

### Slide 35 - One hub for every VPC and the way home

About 30 seconds. One step.

- **On entry:** Part four in three tiles. One hub, one attachment per VPC. Transitive routing, kept apart by route tables. And one shared way out, plus one line home to the data center. So which one do you pick?

### Slide 36 - Peering costs less in dollars; the hub pays back in effort as VPCs grow

About 1.5 minutes. Three steps: on entry, then 2 clicks.

- **On entry:** Same traffic, Singapore prices, two shapes of cost. Three VPCs: peering costs about 10 dollars a month; the hub about 183. Three peerings against three attachments to manage.
- **Click 1:** Ten VPCs: peering still about 10 dollars, the hub about 541. But now forty-five peerings to manage, against ten attachments.
- **Click 2:** So peering is cheaper on the bill, always. The hub pays back in effort, as the VPCs grow. Pay in dollars, or pay in effort.

### Slide 37 - Count your VPCs, check the traffic, then pick

About 1.5 minutes. Six steps: on entry, then 5 clicks.

- **On entry:** Here is the whole talk as one table. Look at your diagram and walk down the rows.
- **Click 1:** Two or three VPCs, and no traffic passing through: peering. Cheap, fast, simple.
- **Click 2:** Many VPCs, or traffic that must pass through: Transit Gateway.
- **Click 3:** Dev and prod must stay apart: Transit Gateway route tables.
- **Click 4:** A shared way out, or your own data center: Transit Gateway, with centralized egress, VPN or Direct Connect.
- **Click 5:** And a bank, or any regulated workload where every flow must be inspected: Transit Gateway first, from day one, because peering traffic goes around the inspection VPC.

### Slide 38 - Questions?

Open time. One step.

- **On entry:** That is all I have. Questions? Anything about peering, the hub, the bank network, or the prices.

### Slide 39 - Thank you for staying connected through every hop

About 30 seconds. One step.

- **On entry:** Thank you for staying connected through every hop of this talk. If you want the slides or want to keep talking, the QR codes take you to my LinkedIn and GitHub. Thank you.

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
| Transit Gateway charge model (per attachment hour, per GB); AWS example 0.05 USD per hour per VPC attachment, 0.02 USD per GB in US East (Ohio) | [Transit Gateway pricing](https://aws.amazon.com/transit-gateway/pricing/#:~:text=%240.05%20per%20VPC%20attachment) |
| Nitro cards, security chip, hypervisor; Nitro cards run the VPC data plane | [AWS HPC blog, Nitro System](https://aws.amazon.com/blogs/hpc/bare-metal-performance-with-the-aws-nitro-system/#:~:text=Nitro%20cards%20provide%20controllers%20for%20the%20VPC%20data%20plane) |
| Nitro Card for VPC, ENA interface, in-transit encryption only in the same or peered VPCs, not through a transit gateway | [Security design of the AWS Nitro System](https://docs.aws.amazon.com/whitepapers/latest/security-design-of-aws-nitro-system/the-components-of-the-nitro-system.html#:~:text=The%20traffic%20must%20not%20pass%20through%20a%20virtual%20network%20device) |
| Singapore: Transit Gateway 0.07 USD per attachment hour, 0.02 USD per GB processed; inter-AZ 0.01 USD per GB each direction; monthly totals for 3 and 10 VPCs | `content/research/pricing-singapore.md` (AWS Price List API, effective 2026-12-01, with SKUs) |
| Peering for more than two VPCs is an anti-pattern | [Well-Architected REL02-BP04](https://docs.aws.amazon.com/wellarchitected/2023-10-03/framework/rel_planning_network_topology_prefer_hub_and_spoke.html#:~:text=Using%20VPC%20peering%20to%20connect%20more%20than%20two%20VPCs) |
| Security group referencing across a transit gateway: on the gateway and on the VPC attachment, not across TGW peering, not through Network Firewall | [AWS blog, security group referencing for Transit Gateway](https://aws.amazon.com/blogs/networking-and-content-delivery/introducing-security-group-referencing-for-aws-transit-gateway/#:~:text=must%20be%20enabled%20on%20both%20the%20transit%20gateway%20and%20the%20Transit%20Gateway%20VPC%20attachment) |
| CIDR sizes, reserved addresses, security groups, peering privacy, RAM sharing, centralized egress, VPN and Direct Connect, NAT, VPN and Direct Connect prices in Singapore, multi-account guidance | `content/research/storyline-round4.md` (AWS documentation through AWS Knowledge and the Price List API, 2026-12-10, with SKUs) |
| Core banking on premises over Direct Connect and VPN, a Transit Gateway hub shared across accounts | [Open Banking on AWS reference architecture](https://docs.aws.amazon.com/reference-architecture-diagrams/latest/financial-services/open-banking-on-aws.html#:~:text=Use%20AWS%20Transit%20Gateway%20as%20the%20central%20hub%20on%20AWS%20to%20manage%20interconnectivity%20between%20workloads%20running%20in%20different%20AWS%20accounts) |
