# Pricing research - Singapore (ap-southeast-1), VPC peering vs Transit Gateway

Retrieval date: 2026-12-09. Region: Asia Pacific (Singapore), ap-southeast-1. Currency: USD. Price List publication dates: AmazonVPC offer version 20261204192521 (published 2026-12-04), AmazonEC2 offer published 2026-12-08. Every price below is effective 2026-12-01.

Prices come from the public AWS Price List bulk API (no sign-in needed). Text-fragment links were checked against the HTML fetched with curl on 2026-12-09 (the text is present in the fetched page); they were not opened in a rendered Chrome, so highlighting is unconfirmed.

## 1. Price table

| Item | Singapore price | Unit | Source (link with text fragment) | Price List SKU / usagetype |
|---|---|---|---|---|
| Transit Gateway VPC attachment, hourly | $0.07 | per attachment per hour | [TGW pricing page](https://aws.amazon.com/transit-gateway/pricing/#:~:text=Each%20partial%20VPC%20Transit%20Gateway%20hour%20consumed%20is%20billed%20as%20a%20full%20hour) (page text confirms hourly billing; the rate itself is JS-rendered, so the Price List record is the primary source) | AmazonVPC, SKU VU4JUFNDJD3K8MGX, usagetype APS1-TransitGateway-Hours, description "$0.07 per Transit Gateway VPC Attachment Hour" |
| Transit Gateway data processing | $0.02 | per GB sent from the VPC to the TGW | [TGW pricing page](https://aws.amazon.com/transit-gateway/pricing/#:~:text=Data%20processing%20charges%20apply%20for%20each%20gigabyte%20sent%20from%20a%20VPC) (rate JS-rendered; Price List is primary) | AmazonVPC, SKU 6PJFJFDGSTZBJW2G, usagetype APS1-TransitGateway-Bytes, description "$0.02 per GB Data Processed by Transit Gateway VPC Attachment" |
| Regional data transfer between AZs | $0.01 | per GB, in each direction (a GB that crosses AZs pays $0.01 out + $0.01 in = $0.02) | [EC2 on-demand pricing](https://aws.amazon.com/ec2/pricing/on-demand/#:~:text=across%20Availability%20Zones%20in%20the%20same%20AWS%20Region%20is%20charged%20at%20%240.01%2FGB%20in%20each%20direction) | AmazonEC2, SKU 2V9AQD6BJZGREWCD, usagetype APS1-DataTransfer-Regional-Bytes, description "$0.010 per GB Regional Data Transfer - in/out/between AZs or using public IP or Elastic IP addresses" |
| VPC peering data over a peering that crosses an AZ (same Region) | $0.01 | per GB, in both the "In" and "Out" direction (same rate as above) | [VPC pricing, VPC Peering](https://aws.amazon.com/vpc/pricing/#:~:text=crosses%20an%20Availability%20Zone%20within%20the%20same%20AWS%20Region%20is%20charged%20at%20%240.01%2FGB) | no separate SKU; billed under APS1-DataTransfer-Regional-Bytes above |
| VPC peering connection itself | $0 | per connection | [Peering docs](https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html#:~:text=There%20is%20no%20charge%20to%20create%20a%20VPC%20peering%20connection) | none (no hourly SKU exists) |
| VPC peering data inside one AZ | $0 | per GB | [Peering docs](https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html#:~:text=All%20data%20transfer%20over%20a%20VPC%20peering%20connection%20that%20stays%20within%20an%20Availability%20Zone%20is%20free) | none |

Other TGW attachment types in Singapore (not used by the model): VPN, Direct Connect, Connect and peering attachments are also $0.07 per hour; data processing is $0.02 per GB for VPC, VPN and Direct Connect attachments (same Price List file, usagetypes APS1-TransitGateway-Hours and APS1-TransitGateway-Bytes).

## 2. Data-transfer rules

| Rule | Source |
|---|---|
| Creating a peering connection is free. | [Peering docs](https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html#:~:text=There%20is%20no%20charge%20to%20create%20a%20VPC%20peering%20connection) |
| All data over a peering that stays within one Availability Zone is free, even between accounts. | [Peering docs](https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html#:~:text=All%20data%20transfer%20over%20a%20VPC%20peering%20connection%20that%20stays%20within%20an%20Availability%20Zone%20is%20free) |
| Charges apply for peering data that crosses Availability Zones (and Regions). | [Peering docs](https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html#:~:text=Charges%20apply%20for%20data%20transfer%20over%20VPC%20peering%20connections%20that%20cross%20Availability%20Zones%20and%20Regions) |
| Cross-AZ peering data in the same Region is $0.01/GB in both the "In" and "Out" direction, so each GB costs $0.02 in total (one $0.01 on the sending side, one on the receiving side). | [VPC pricing](https://aws.amazon.com/vpc/pricing/#:~:text=crosses%20an%20Availability%20Zone%20within%20the%20same%20AWS%20Region%20is%20charged%20at%20%240.01%2FGB) and [EC2 on-demand pricing](https://aws.amazon.com/ec2/pricing/on-demand/#:~:text=across%20Availability%20Zones%20in%20the%20same%20AWS%20Region%20is%20charged%20at%20%240.01%2FGB%20in%20each%20direction) |
| Transit Gateway: a processing charge applies to each GB sent from a VPC to the TGW. | [TGW pricing](https://aws.amazon.com/transit-gateway/pricing/#:~:text=Data%20processing%20charges%20apply%20for%20each%20gigabyte%20sent%20from%20a%20VPC) |
| Transit Gateway: standard AWS data transfer charges apply in addition to the TGW charges, so cross-AZ traffic between an instance and the TGW attachment pays the $0.01/GB-each-direction inter-AZ rate on top of the $0.02/GB processing. The page does not spell out the cross-AZ case; this is the reading of "standard data transfer charges, in addition", so confirm with a billing test or AWS Support before stating it as a hard rule on a slide. | [TGW pricing](https://aws.amazon.com/transit-gateway/pricing/#:~:text=You%20will%20incur%20standard%20AWS%20data%20transfer%20charges%2C%20in%20addition%20to%20any%20Transit%20Gateway%20charges) |
| Transit Gateway: each partial attachment hour is billed as a full hour; hourly billing runs until the attachment is deleted. | [TGW pricing](https://aws.amazon.com/transit-gateway/pricing/#:~:text=Each%20partial%20VPC%20Transit%20Gateway%20hour%20consumed%20is%20billed%20as%20a%20full%20hour) |
| Transit Gateway: you enable one subnet per AZ for the attachment, and traffic is forwarded only through the attachment subnet of the same AZ, so traffic can stay inside an AZ. | [TGW attachments doc](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html#:~:text=you%20must%20specify%20one%20subnet%20from%20each%20Availability%20Zone) |

## 3. Cost model for slide 27

Assumptions (illustrative, state them on the slide):

| Assumption | Value |
|---|---|
| Hours per month | 730 |
| Traffic between VPCs, whole estate | 1,000 GB per month (a round illustrative figure, not measured) |
| Share of that traffic that crosses AZs | 50 percent, so 500 GB crosses AZs and 500 GB stays in one AZ |
| Topology | Peering: full mesh, n(n-1)/2 connections. TGW: one attachment per VPC, one TGW |
| Not counted | Cross-account sharing, TGW route tables (free), VPC/subnet/EC2 costs, NAT, endpoints |

Formulas:

- Peering = 0 (connections) + cross-AZ GB x $0.02 (that is $0.01 out + $0.01 in) = 500 x 0.02 = $10.00. The cost does not depend on n; only the connection count grows.
- TGW = n x 730 x $0.07 (attachment hours) + 1,000 GB x $0.02 (processing) + 500 GB x $0.02 (inter-AZ, the "in addition" reading of the pricing page) = n x $51.10 + $20 + $10.

| | 3 VPCs | 10 VPCs |
|---|---|---|
| Peering connections needed, n(n-1)/2 | 3 | 45 |
| Peering connection fees | $0 | $0 |
| Peering data transfer (500 GB x $0.02) | $10.00 | $10.00 |
| **Peering monthly total** | **$10.00** | **$10.00** |
| TGW attachment hours (n x 730 x 0.07) | 3 x 51.10 = $153.30 | 10 x 51.10 = $511.00 |
| TGW data processing (1,000 GB x 0.02) | $20.00 | $20.00 |
| TGW inter-AZ transfer (500 GB x 0.02) | $10.00 | $10.00 |
| **TGW monthly total** | **$183.30** | **$541.00** |
| TGW total if the inter-AZ line is not charged | $173.30 | $531.00 |

Finding the orchestrator must handle: on the bill alone, peering is cheaper at both 3 and 10 VPCs at this traffic level, and TGW never wins on price per GB ($0.02 processing plus any inter-AZ fee, against peering at most $0.02 per cross-AZ GB and $0 inside an AZ). The attachment hours grow with n (about $51.10 per VPC per month). The claim "as VPCs grow, the hub pays for itself" therefore holds only for operations (45 peering links with their route-table entries and no transitive routing, against 10 attachments and one hub), not for the AWS bill. The 45 peering connections are free but must each be created, accepted, routed and kept free of overlapping CIDRs. There is no price crossover point in this model: the data cost is equal or lower for peering at every volume. Suggested wording for slide 27: "peering is cheaper in dollars; the hub pays back in effort".

## 4. Suggested numbers for the slides

- Slide 25: "$0.07 per attachment per hour (about $51 per VPC per month at 730 h) + $0.02 per GB processed, Singapore", plus "cross-AZ traffic also pays standard inter-AZ transfer, $0.01/GB each way".
- Slide 27: show the four totals with the assumptions in a footnote: 3 VPCs: peering $10 vs TGW about $183; 10 VPCs: peering $10 vs TGW about $541 (1,000 GB per month, 50 percent crossing AZs, 730 h). Message: the hub costs money and buys simplicity (3 vs 45 connections, one hub to route through), not savings.
