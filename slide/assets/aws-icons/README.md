# AWS Architecture Icons used by the deck

## Source

Official AWS Architecture Icons asset package, release dated 07312026 (July 2026, the Q3 quarterly release), downloaded 2026-12-09 from https://aws.amazon.com/architecture/icons/ (file `Icon-package_07312026.<hash>.zip`). The SVG files here are byte-identical copies of the package files; only the file names were shortened. The artwork was not edited. Per the AWS page, packages are released quarterly (end of January, April, July) and there is no Q4 release, so 07312026 is the latest as of the download date.

## Usage terms

The icon page states the permission:

> We allow customers and partners to use these toolkits and assets to create architecture diagrams.

Source: https://aws.amazon.com/architecture/icons/#:~:text=We%20allow%20customers%20and%20partners%20to%20use%20these%20toolkits%20and%20assets%20to%20create%20architecture%20diagrams. (verified present in the fetched page)

> You can also put icons in materials like whitepapers, presentations, data sheets, and posters.

Source: https://aws.amazon.com/architecture/icons/#:~:text=You%20can%20also%20put%20icons%20in%20materials%20like%20whitepapers%2C%20presentations%2C%20data%20sheets%2C%20and%20posters. (verified present in the fetched page)

The icon page and the package contain no explicit rule on cropping, recolouring or renaming files. The AWS Trademark Guidelines (for AWS Marks, i.e. logos; whether they bind the service icons is not stated and was not verified) say:

> You will not alter the logo images in any manner, including but not limited to changing the proportion, color, or font of the AWS Marks, or adding or removing any elements to or from the images.

Source: https://aws.amazon.com/trademark-guidelines/#:~:text=You%20will%20not%20alter%20the%20logo%20images%20in%20any%20manner (verified present)

> You will not display the AWS Marks in any manner that implies sponsorship or endorsement by AWS other than by using the Marks as specifically authorized by AWS.

Source: https://aws.amazon.com/trademark-guidelines/#:~:text=You%20will%20not%20display%20the%20AWS%20Marks%20in%20any%20manner%20that%20implies%20sponsorship%20or%20endorsement%20by%20AWS (verified present)

Working rule for the deck: use the icons as supplied (no recolouring, stretching, cropping or adding elements), only to illustrate AWS architecture, and do not present the talk as AWS-endorsed. This is factual reading of public pages, not legal advice; confirm with legal if the deck is published outside a training setting.

## Files

Size follows the package convention: group icons 32px (viewBox 40), service icons 64px (viewBox 80), resource icons 48px (viewBox 48). Group icons are the small corner badge of a group box, not the whole frame: the deck draws the coloured border and places the badge in its top-left corner.

| File | Official icon name | Category |
|---|---|---|
| group-aws-cloud.svg | AWS Cloud | group |
| group-region.svg | Region | group |
| group-vpc.svg | Virtual private cloud (VPC) | group |
| group-public-subnet.svg | Public subnet | group |
| group-private-subnet.svg | Private subnet | group |
| service-vpc.svg | Amazon Virtual Private Cloud | service |
| service-ec2.svg | Amazon EC2 | service |
| service-transit-gateway.svg | AWS Transit Gateway | service |
| service-nitro-enclaves.svg | AWS Nitro Enclaves | service |
| res-vpc.svg | Amazon VPC Virtual private cloud (VPC) | resource |
| res-ec2-instance.svg | Amazon EC2 Instance | resource |
| res-ec2-instances.svg | Amazon EC2 Instances | resource |
| res-vpc-peering.svg | Amazon VPC Peering connection | resource |
| res-transit-gateway-attachment.svg | AWS Transit Gateway Attachment | resource |
| res-nat-gateway.svg | Amazon VPC NAT gateway | resource |
| res-internet-gateway.svg | Amazon VPC Internet gateway | resource |
| res-router.svg | Amazon VPC Router (stands in for a route table) | resource |
| res-eni.svg | Amazon VPC Elastic network interface | resource |
| res-client.svg | Client (General, light) | resource (general) |
| res-users.svg | Users (General, light) | resource (general) |
| res-server.svg | Traditional server (General, light) | resource (general) |
| group-account.svg | AWS Account | group |
| group-corporate-data-center.svg | Corporate data center | group |
| service-site-to-site-vpn.svg | AWS Site-to-Site VPN | service |
| service-direct-connect.svg | AWS Direct Connect | service |
| service-network-firewall.svg | AWS Network Firewall | service |
| service-ram.svg | AWS Resource Access Manager | service |
| service-rds.svg | Amazon RDS | service |
| res-customer-gateway.svg | Amazon VPC Customer gateway | resource |
| res-vpn-connection.svg | Amazon VPC VPN connection | resource |
| res-dx-gateway.svg | AWS Direct Connect Gateway | resource |
| res-account.svg | AWS Organizations Account | resource |
| res-database.svg | Database (General, light) | resource (general) |
| res-internet.svg | Internet (General, light) | resource (general) |
| res-mobile-client.svg | Mobile client (General, light) | resource (general) |
| res-office-building.svg | Office building (General, light) | resource (general) |
| res-gateway-load-balancer.svg | Elastic Load Balancing Gateway Load Balancer | resource |
| res-firewall.svg | Firewall (General, light) | resource (general) |

The rows from group-account.svg down were added 2026-12-10 from the same 07312026 package (re-downloaded; `res-client.svg` compared byte-identical to the package file, confirming the same release). `res-gateway-load-balancer.svg` and `res-firewall.svg` were added 2026-12-11 from the same 07312026 package (`res-account.svg` compared identical to the package file apart from line endings).

Not in the package: an Availability Zone group icon (draw the AZ box with a dashed border and a text label), a route table resource icon (the package has only the VPC Router icon), a "shared services" icon (use the VPC group plus a label), and a Nitro system icon other than AWS Nitro Enclaves (which is the Nitro Enclaves service, not the Nitro hypervisor in general).

## Internal ids

Every file carries internal `id` attributes (Figma export names). No file has `url(#...)` or `href="#..."` references, no gradients, no clipPath, no script, no external images. Loaded through `<img>` the ids are isolated and harmless. Inlined into one HTML page the ids duplicate and can collide for `getElementById`, CSS selectors or `<use>`, though nothing inside the SVGs depends on them, so they can be stripped or prefixed at inline time.

| Ids | Files |
|---|---|
| `Rectangle`, `Fill-1`, plus a long `Icon-Architecture-Group/32/...` id | group-aws-cloud, group-region, group-vpc, group-public-subnet, group-private-subnet (the same `Rectangle` and `Fill-1` in all five) |
| `Icon-Architecture-BG/64/Compute` or `.../Networking-Content-Delivery`, `Rectangle`, `<Service>_Icon_64_Squid`, `Icon-Architecture/64/Arch_...` | service-vpc, service-ec2, service-transit-gateway, service-nitro-enclaves (`Rectangle` in all four; the BG id repeats in the two Compute and two Networking files) |
| `Fill-1` | res-transit-gateway-attachment, res-users, res-vpc (and the group files) |
| `Fill-3` | res-client |
| `Fill-18` | res-server |
| `<Name>_Resource-Icon_light-bg` plus a unique `Icon-Resource/...` id | res-ec2-instance, res-ec2-instances, res-eni, res-internet-gateway, res-nat-gateway, res-router, res-vpc-peering (unique per file) |

Colliding between files: `Rectangle` (9 files), `Fill-1` (8 files), `Icon-Architecture-BG/64/Compute` (2), `Icon-Architecture-BG/64/Networking-Content-Delivery` (2). All other ids are unique per file.
