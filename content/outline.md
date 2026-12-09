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
| 3 | Basics | Your app already lives inside a private network called a VPC | Address range; subnets in Availability Zones; your EC2 or container inside | Architecture diagram: VPC, 2 subnets, instance | 1.5 |
| 4 | Basics | The route table decides where every packet leaves your subnet | `local` route; `0.0.0.0/0` to the internet gateway; one table per subnet | Diagram, zoom into the route table | 1.5 |
| 5 | Basics | Two VPCs cannot talk by default, even in the same account | Isolation is the default; no route between them; something must connect them | Diagram: two VPCs, blocked packet | 1 |
| 6 | Recap 1 | Part 1 in three tiles | VPC = private network; route table = signpost; isolated by default | Rounded tiles | 0.5 |
| 7 | Peering opener | A private bridge between two buildings beats going out through the street | Everyday image of a skybridge | Everyday illustration | 0.5 |
| 8 | Peering | A VPC peering connection joins two VPCs as if they were one network | Private IPs; same or other account; same or other Region; stays on the AWS backbone | Diagram: dev VPC, prod VPC, peering | 1.5 |
| 9 | Peering | Peering works only after both sides add a route to each other | Request and accept; route in both tables; security groups still apply | Diagram, zoom into both route tables | 1.5 |
| 10 | Peering | Overlapping address ranges make peering impossible, so plan CIDR blocks first | `10.0.0.0/16` against `10.0.0.0/16` is rejected; overlap blocks even with secondary blocks | AWS whitepaper | 1 |
| 11 | Peering, optional | Creating a peering takes three steps in the console: request, accept, route | Mock AWS Console screens in Cloudscape style | Walkthrough, kept only if time allows | 1.5 |
| 12 | Recap 2 | Part 2 in three tiles | Bridge between two VPCs; routes on both sides; no overlapping ranges | Rounded tiles | 0.5 |
| 13 | Limits | Peering is not transitive: A reaches B and B reaches C, yet A cannot reach C | The quiz first; the packet stops at B; A-C needs its own peering | Diagram: 3 VPCs, animated packet | 1.5 |
| 14 | Limits | A peered VPC cannot borrow your NAT gateway or internet gateway | No edge-to-edge routing; also VPN and Direct Connect | re:Post article | 1 |
| 15 | Limits | Every new VPC in a full mesh needs a peering to every other VPC | 4 VPCs = 6, 10 = 45, 20 = 190; every route table edited by hand | Mesh drawn line by line | 1.5 |
| 16 | Limits | AWS itself calls peering more than two VPCs an anti-pattern | Well-Architected REL02-BP04; 50 peerings per VPC, up to 125 | Well-Architected, quotas page | 0.5 |
| 17 | Recap 3 | Part 3 in three tiles | Not transitive; no shared way out; mesh grows as n(n-1)/2 | Rounded tiles | 0.5 |
| 18 | Nitro | VPC networking does not run on your server's CPU: it runs on a dedicated Nitro card | Nitro card, security chip, hypervisor; the VPC data plane offloaded; ENA is what your instance sees | Isometric server, zoom into the Nitro Card for VPC | 1.5 |
| 19 | Nitro | The Nitro card encrypts traffic between peered VPCs, but not through a transit gateway | AES-256-GCM on supported instances; same or peered VPC; not through a load balancer or transit gateway | Nitro security whitepaper | 1 |
| 20 | Recap 4 | Part 4 in three tiles | Networking on hardware; host CPU left to you; encryption in VPC and peering | Rounded tiles | 0.5 |
| 21 | Hub opener | A city that outgrows its bridges builds a central station | Everyday image of a transit hub | Everyday illustration | 0.5 |
| 22 | Transit Gateway | Transit Gateway turns the mesh into a hub: one attachment per VPC | 10 VPCs = 10 attachments instead of 45 peerings; up to 5000 attachments per Region | Diagram: mesh morphs into hub and spoke | 1.5 |
| 23 | Transit Gateway | Through the hub, A reaches C: Transit Gateway routes transitively | Packet passes through the hub; routing held in one place | Diagram, animated packet through the hub | 1 |
| 24 | Transit Gateway | Separate Transit Gateway route tables keep dev and prod apart on one hub | Association and propagation; dev cannot reach prod; shared services reach both | Diagram, zoom into two TGW route tables | 1.5 |
| 25 | Transit Gateway | The hub costs one extra hop and a charge for every hour and every gigabyte | Added latency; per-attachment hourly charge and per-GB processing, Singapore prices; no security group cross-reference | Pricing page, whitepaper comparison | 1 |
| 26 | Recap 5 | Part 5 in three tiles | One hub, n attachments; transitive routing; route tables for separation | Rounded tiles | 0.5 |
| 27 | Choose | For two VPCs peering wins; as VPCs grow, the hub pays for itself | Monthly cost of 3 and 10 VPCs with each option, Singapore prices | Computed from verified prices | 1.5 |
| 28 | Choose | Count your VPCs, check whether traffic must pass through, then pick | Decision table: VPC count, transit need, cost | When-to-pick table | 1.5 |
| 29 | Closing | Start with a bridge, grow into a hub | Takeaway; GitHub and LinkedIn QR codes | FCAJ closing slide | 1 |

Total: 30 minutes with slide 11, 28.5 without.

## Outline rounds

| Round | Change | Accepted |
|---|---|---|
| 1 | First full outline, 29 slides | Yes, 2026-12-09 |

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
| Peering for more than two VPCs is an anti-pattern | [Well-Architected REL02-BP04](https://docs.aws.amazon.com/wellarchitected/2023-10-03/framework/rel_planning_network_topology_prefer_hub_and_spoke.html#:~:text=Using%20VPC%20peering%20to%20connect%20more%20than%20two%20VPCs) |
