# Script - VPC Peering & Transit Gateway: Connecting the Sky

Spoken English for one presenter, about 43 minutes before questions, for the deck in `slide/`; the slides, outline and figures are in `content/outline.md`. Each slide opens at its first step without a click; every "Click" line is one press of the right arrow, and the press after the last step moves to the next slide. Each slide's section is copied into its presenter notes (`notes` in `slide/src/NN.json`, VPC-D6); the Vietnamese speaker script `speaker/script.vi.md`, outside git, follows these sections one to one (VPC-D11).

## Slide 1 - VPC Peering & Transit Gateway: Connecting the Sky

About 30 seconds. One step.

- **On entry:** Hello everyone, I am Khiem. In the next forty minutes we connect the sky: how separate networks on AWS talk to each other privately, with VPC Peering and with Transit Gateway. By the end you will look at a diagram of many VPCs, pick one of the two, and explain why.

## Slide 2 - In your labs, everything lives in one account and one VPC

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** Let us start from your labs. You open one AWS account, you create one VPC, and everything goes inside it.
- **Click 1:** Your app and your database sit side by side in the same VPC, so they reach each other with no extra work. One network, nothing to connect.
- **Click 2:** And that is completely normal while you are learning. But it is not how a company runs. Let me show you a bank.

## Slide 3 - A bank gives every team its own AWS account

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Meet SkyBank, a fictional bank we follow for the whole talk. Its engineers are split into teams: Mobile App, Payments, Fraud, Lending, Data. Each team owns one part of the business, and each team owns its own AWS account - its own space on AWS, with its own bill and its own permissions.
- **Click 1:** Each team also has its own pipeline, and each pipeline ships on its own schedule. An account is the boundary for isolation, for access and for billing. If something breaks in Fraud, the damage stays in Fraud: a small blast radius.
- **Click 2:** Compare that with one shared account: two teams deploy at the same time, change the same resources, and step on each other. Conflicts, and nobody knows who owns what.
- **Click 3:** So every team gets its own account and its own VPC. But the teams still need to call each other. Today's question: how do their networks talk?

## Slide 4 - Your app already lives in a private network: a VPC

About 1.5 minutes. Five steps: on entry, then 4 clicks.

- **On entry:** First, a quick refresher on the pieces you already use. Here is the AWS Cloud, and inside it one Region, Singapore for this talk.
- **Click 1:** Inside the Region, a VPC: a Virtual Private Cloud. It is your private network, and it has an address range, here 10.0.0.0/16. We call that range a CIDR block.
- **Click 2:** The VPC is split into subnets, and each subnet lives in one Availability Zone - one data center group. Two zones here, one subnet in each.
- **Click 3:** And your app, an EC2 instance or a container, sits inside one of those subnets. Every time you deployed something, it landed in a VPC like this, even if someone else built it.
- **Click 4:** Let us zoom into that label, 10.0.0.0/16. What does the slash 16 actually mean?

## Slide 5 - The slash number says how many addresses you get

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** An IPv4 address is four numbers, called octets: 10, 0, 0, 0.
- **Click 1:** Each octet is 8 bits, so the address is 32 bits. The number after the slash says how many leading bits are locked. Slash 16 locks the first 16 bits, and leaves 16 bits free. Two to the power of 16 is 65,536 addresses.
- **Click 2:** The more bits you lock, the fewer addresses you get: slash 20 gives 4,096, slash 24 gives 256, slash 28 only 16. A VPC can be anything between slash 16 and slash 28.
- **Click 3:** One detail people forget: AWS keeps 5 addresses in every subnet for itself. A slash 24 subnet gives you 251 usable addresses, not 256. Keep this in mind, because address ranges come back later and they will bite us.

## Slide 6 - The route table decides where packets leave a subnet

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Back to our VPC. Who decides where a packet goes next?
- **Click 1:** The route table. Think of it as the signpost of the subnet. The first row says 10.0.0.0/16 goes to local: anything inside the VPC stays inside.
- **Click 2:** The second row is 0.0.0.0/0. Look at the bits: none of them is locked, so it matches every address. Anything not matched elsewhere goes to the internet gateway, and that is how your app reaches the internet.
- **Click 3:** When two rows match, the most specific one wins - the one with more locked bits. So traffic to 10.0.0.0/16 still stays local, even though 0.0.0.0/0 also matches it.

## Slide 7 - VPCs in two accounts cannot talk by default

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** Now two SkyBank teams: Mobile App with 10.0.0.0/16 on the left, Payments with 10.1.0.0/16 on the right. Two accounts, two VPCs.
- **Click 1:** The app sends a packet to Payments. It stops at the border. Out of the box, a VPC is an island.
- **Click 2:** Look at both route tables: each one knows only its own range, local. There is no route to the other side. Something must connect them.

## Slide 8 - A VPC is private and isolated by default

About 30 seconds. One step.

- **On entry:** Three things to keep from the basics. A VPC is your private network with an address range. The route table is the signpost. And isolation is the default: two VPCs do not talk until you connect them.

## Slide 9 - The mobile app must call Payments to move money

About 30 seconds. Three steps: on entry, then 2 clicks.

- **On entry:** Part two. A SkyBank customer opens the app and presses Transfer.
- **Click 1:** That press means the Mobile App account must call the Payments API in another account. How does the call get there?
- **Click 2:** Two ways. Out over the public internet, or a straight, private path between the two VPCs. Let us look at the private one first.

## Slide 10 - A VPC peering joins two VPCs like one network

About 1.5 minutes. Three steps: on entry, then 2 clicks.

- **On entry:** Here are the two VPCs again, each app with its private IP address.
- **Click 1:** A VPC peering connection is a private bridge between two VPCs. Once it is built, the two VPCs talk as if they were one network, using private IP addresses.
- **Click 2:** Packets now cross both ways. Four properties to remember: it uses private IPs; it works within one account or across two accounts; within one Region or across Regions; and the traffic stays on the AWS backbone, it never goes out to the public internet.

## Slide 11 - Going over the internet works, but exposes Payments

About 1.5 minutes. Three steps: on entry, then 2 clicks.

- **On entry:** But why not just use the internet? It does work. Each VPC needs an internet gateway, the Payments API needs a public IP address, and its security group must be open to the internet.
- **Click 1:** And that is the problem. Payments now has a public address and an open door. Anyone on the internet can knock, not just our app. It also costs money: in Singapore, 0.005 dollars per public IPv4 address per hour, and 0.01 dollars per gigabyte in each direction.
- **Click 2:** With peering, the call keeps private addresses, needs no gateway and never touches the internet. Private, and simpler. But what is this bridge, physically?

## Slide 12 - The bridge is not a cable: it lives in AWS hardware

About 1 minute. Five steps: on entry, then 4 clicks.

- **On entry:** There is no cable between your two VPCs. Let us go and look. This is an AWS data center on its campus.
- **Click 1:** Lift the roof: a hall full of rows of racks.
- **Click 2:** We drop down to the end of one row.
- **Click 3:** We fly down the row and stop at one rack.
- **Click 4:** And one server slides out. Your peering is software running on servers like this one. Let us open it.

## Slide 13 - VPC networking runs on a Nitro card, not your CPU

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** This is the server, lid open. AWS builds its servers on the Nitro System.
- **Click 1:** Three kinds of parts matter. The host CPU and memory: that is what you rent, your instance. The Nitro cards. And the Nitro security chip. A thin Nitro hypervisor sits on top.
- **Click 2:** Zoom into this one: the Nitro Card for VPC. The VPC data plane - the part that actually moves the packets - runs here, on the card, not on your CPU. So routing, security groups and peering do not steal cycles from your app.
- **Click 3:** What your instance sees is a network interface called ENA, the Elastic Network Adapter. Behind it, this card does the work.

## Slide 14 - The Nitro card encrypts traffic between peered VPCs, but not through a transit gateway

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** The card does one more thing. On supported instance types, traffic between two instances in the same VPC is encrypted automatically, with AES-256-GCM, and with no performance cost.
- **Click 1:** The same is true between peered VPCs: the card encrypts across the bridge.
- **Click 2:** But if traffic passes through a transit gateway, or a load balancer, the card does not encrypt it. Remember this one: it is a small point in favour of peering when we compare later.

## Slide 15 - Peering works only once both sides add a route

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Back to the bridge. Building it is not enough: here the packet is still stuck.
- **Click 1:** First, the Mobile App account requests the peering, and the Payments account accepts it. Two accounts, so both must agree. The line turns solid.
- **Click 2:** Then Mobile App adds a route: 10.1.0.0/16 goes to the peering, pcx-1a2b. The packet crosses, but the answer cannot come back.
- **Click 3:** Payments adds the route back: 10.0.0.0/16 to the same peering. Now the round trip works. Routes on both sides, every time.

## Slide 16 - A route opens the road; the security group decides

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Is that enough? Not yet. Around the Payments API and its database there is a security group, the red dashed box. Think of it as the door guard of each instance.
- **Click 1:** A security group is stateful, it holds allow rules only, and by default it lets nothing in. Payments writes one rule: allow port 443 from the app's security group. Because the app lives in another account, the account number comes first, then the group ID. This works across a peering in the same Region.
- **Click 2:** The API call on 443 passes.
- **Click 3:** But a reporting job from the same VPC tries port 5432, the database. Refused. The peering is there, the routes are there, and still the door guard says no. Route opens the road; the security group decides who gets in.

## Slide 17 - Overlapping address ranges make peering impossible

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** A new team joins: Lending. When they created their VPC, they picked 10.1.0.0/16 - exactly the same range as Payments.
- **Click 1:** They try to peer with Payments: rejected. Two VPCs whose address ranges overlap cannot be peered, because a packet to 10.1.0.5 would not know which side to go to.
- **Click 2:** Lending rebuilds on 10.3.0.0/16, and the line connects. The lesson: plan the address range of every team before anyone builds. Remember slide 5? This is where it bites.

## Slide 18 - A peering takes three steps: request, accept, route

About 1.5 minutes. Three steps: on entry, then 2 clicks. Skip the detail when short on time.

- **On entry:** Here is what it looks like in the console. In the Mobile App account: VPC, Peering connections, Create. You choose your VPC, the other account's ID, the other VPC, and you click Create.
- **Click 1:** In the Payments account, the request shows up as pending. Someone in Payments clicks Accept. Without this, nothing happens.
- **Click 2:** Last, the routes, on both sides, as we just saw. Request, accept, route. Three steps.

## Slide 19 - Peering: a private bridge with routes on both sides

About 30 seconds. One step.

- **On entry:** Four things to keep from part two. Peering is a private bridge, no internet. It runs on the Nitro card. It needs routes on both sides and the security group at the door. And the ranges must not overlap. So far, peering looks perfect. Let us see where it stops.

## Slide 20 - Peering is not transitive: the app cannot reach Fraud

About 1.5 minutes. Five steps: on entry, then 4 clicks.

- **On entry:** A quiz. Mobile App is peered with Payments. Payments is peered with Fraud. Can the app reach Fraud? Think for a second. Hands up if you say yes.
- **Click 1:** The app reaches Payments, fine. Payments reaches Fraud, fine.
- **Click 2:** Now the app sends to Fraud through Payments, and the packet stops at Payments.
- **Click 3:** Look closely: this is where it stopped. A peering carries traffic only between its own two VPCs. It is not transitive: passing through one network to reach another is not allowed.
- **Click 4:** If the app needs Fraud, it needs its own peering, this dashed line. Keep that in mind; it adds up fast.

## Slide 21 - A peer cannot borrow your NAT, VPN or Direct Connect

About 1 minute. Four steps: on entry, then 3 clicks.

- **On entry:** Second limit. Payments has a NAT gateway, an internet gateway, and a VPN link to core banking in the bank's own data center. Mobile App is peered with Payments.
- **Click 1:** The app tries to go out to the internet through Payments' NAT gateway. Stopped.
- **Click 2:** It tries to reach core banking through Payments' VPN. Stopped too.
- **Click 3:** The rule is called no edge-to-edge routing: a peer cannot borrow your way out - no NAT, no internet gateway, no VPN, no Direct Connect. Each VPC needs its own.

## Slide 22 - Each new team VPC needs a peering to every other

About 1.5 minutes. Three steps: on entry, then 2 clicks.

- **On entry:** Third limit, and the biggest. SkyBank grows. With four team VPCs, for everyone to reach everyone, you need six peerings.
- **Click 1:** Ten VPCs: forty-five peerings.
- **Click 2:** Twenty VPCs: one hundred ninety. The formula is n times n minus one, over two. And every one of these lines needs routes added by hand, on both sides. This is called a full mesh, and nobody wants to run it.

## Slide 23 - AWS calls multi-VPC peering an anti-pattern

About 30 seconds. Two steps: on entry, then 1 click.

- **On entry:** AWS says it too. The Well-Architected Framework, REL02-BP04, lists using VPC peering to connect more than two VPCs as an anti-pattern.
- **Click 1:** There is also a hard limit: 50 peerings per VPC by default, up to 125. The AWS Security Reference Architecture allows peering only for fewer than ten VPCs that are controlled and secured. And real banks rarely use peering at all: a peering is a direct bridge, so its traffic never passes the central firewall a bank wants on every flow. Keep that last point; it comes back.

## Slide 24 - Peering: not transitive, no shared way out

About 30 seconds. One step.

- **On entry:** The limits of peering in three tiles. Not transitive: the app cannot reach Fraud through Payments. No shared way out: no borrowing NAT, VPN or Direct Connect. And a mesh grows as n times n minus one over two. We need something in the middle.

## Slide 25 - The network team builds one hub and shares it with every team

About 1 minute. Four steps: on entry, then 3 clicks.

- **On entry:** Part four. SkyBank creates one more team: the Network team, with its own Network account. In it they build one hub: an AWS Transit Gateway.
- **Click 1:** They share the hub with the whole SkyBank organization through AWS Resource Access Manager, RAM. Every team account can now see it.
- **Click 2:** Each team creates a Transit Gateway attachment for its VPC, in its own account - this icon on each line. An attachment is simply a VPC's connection to the hub.
- **Click 3:** And the Network team accepts each attachment and puts it in a hub route table. Only the owner of the hub decides the routing. Teams plug in; the Network team controls the traffic.

## Slide 26 - Transit Gateway: one hub, one attachment per VPC

About 1.5 minutes. Three steps: on entry, then 2 clicks.

- **On entry:** Remember the mesh of ten VPCs? Forty-five peerings.
- **Click 1:** Put a Transit Gateway in the middle, and the forty-five lines collapse into ten spokes. One attachment per VPC. Add an eleventh team: one more attachment, not ten more peerings.
- **Click 2:** And it scales: up to five thousand attachments per Region.

## Slide 27 - Transit Gateway routes the app to Fraud via the hub

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** Our quiz again: Mobile App, Payments and Fraud, each attached to the hub.
- **Click 1:** The app sends to Fraud. The packet goes into the hub, and out to Fraud. That is transitive routing - exactly what peering could not do.
- **Click 2:** And all the routes live in one place: the hub route table. Change it once, not in every VPC.

## Slide 28 - Route tables keep dev and prod apart on one hub

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** "But if everything connects to one hub, can dev reach prod?" Good question. Here are dev VPCs, prod VPCs and a shared services VPC on the same hub.
- **Click 1:** The hub can hold several route tables. Two words: association says which table a VPC uses; propagation says which routes a table learns. The dev table learns dev and shared services.
- **Click 2:** The prod table learns prod and shared services.
- **Click 3:** So a dev packet to prod is blocked - there is no route - but both dev and prod reach shared services. One hub, separate worlds.

## Slide 29 - One egress VPC gives every team a way out

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Remember, peering could not share a way out. Today every team pays for its own NAT gateway - the shared way out to the internet for private instances. Count them, and remember each costs 0.059 dollars per hour in Singapore, per Availability Zone.
- **Click 1:** With the hub, every team sends 0.0.0.0/0 to the Transit Gateway. The Network team runs one egress VPC with one NAT gateway per Availability Zone, a firewall, and the internet gateway.
- **Click 2:** A packet from Fraud goes into the hub, through the firewall, through the NAT, and out. One place to watch and control what leaves the bank.
- **Click 3:** It is a trade-off, not a rule: fewer NAT gateways, but every gigabyte through the hub costs 0.02 dollars. A VPC with huge traffic can still be cheaper with its own NAT.

## Slide 30 - One hub link joins core banking to every team

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Now the bank's own data center. Core banking - accounts, balances - still runs on premises, on 172.16.0.0/16.
- **Click 1:** With peering, there is no edge-to-edge routing, so every team VPC would need its own link home. Five teams, five links. Crossed out.
- **Click 2:** With the hub, the data center connects once, with one attachment.
- **Click 3:** Payments' packet goes into the hub and reaches core banking. The hub route table has one row: 172.16.0.0/16 goes to the VPN. One link, every team. AWS's Open Banking reference architecture shows exactly this shape.

## Slide 31 - VPN is up in hours; Direct Connect is private

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** Two ways to build that link. First, a Site-to-Site VPN: an encrypted tunnel over the internet. You can set it up in hours, up to 1.25 gigabits per second per tunnel.
- **Click 1:** Second, Direct Connect: a private line from your data center into AWS, through a colocation site. 1, 10 or 100 gigabits, steady latency, but it takes weeks to deliver.
- **Click 2:** Banks usually run both: Direct Connect as the main line, VPN as the backup. Together, that is a hybrid cloud.

## Slide 32 - A bank gives every way in and out its own account

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Let us zoom out to how a real bank builds this. Here is the hub in the Network account, with the team accounts attached, as before.
- **Click 1:** A bank goes further: every way in or out of the bank gets its own account. Internet inbound - customers coming in. Third-party - partners and vendors. Data center. Office network. Each attaches to the hub.
- **Click 2:** And one more: the Security account, with the inspection VPC. Every flow passes through here.
- **Click 3:** Why separate accounts? Own permissions, own logs, small blast radius. AWS's Security Reference Architecture puts these VPCs in one Network account; banks often split each edge into its own. A senior banker who reviewed this talk confirmed this shape.

## Slide 33 - Every way in or out crosses one inspection VPC

About 1.5 minutes. Four steps: on entry, then 3 clicks.

- **On entry:** Inside the inspection VPC: an attachment subnet, a Gateway Load Balancer endpoint, the Gateway Load Balancer, and a row of firewall virtual machines from a third-party vendor.
- **Click 1:** A packet from a third-party partner enters the hub. The hub's route table sends it to the inspection VPC first: through the endpoint, the load balancer, into one firewall. The load balancer wraps the packet in GENEVE, so the firewall still sees the original source and destination.
- **Click 2:** If the firewall allows it, the packet goes back through the hub, and on to Payments.
- **Click 3:** One setting matters: appliance mode on the attachment. It keeps both directions of a flow on the same firewall; without it, the reply can hit another firewall that never saw the request, and get dropped. If you prefer AWS-native, AWS Network Firewall fits the same spot. And now you see why banks skip peering: a peering would go around this whole VPC.

## Slide 34 - The hub costs one extra hop and a charge per hour and per gigabyte

About 1 minute. Three steps: on entry, then 2 clicks.

- **On entry:** Nothing is free. Peering goes straight from the app to Payments; the hub adds one hop in the middle, a little extra latency.
- **Click 1:** And it costs money: in Singapore, 0.07 dollars per attachment per hour, plus 0.02 dollars per gigabyte sent into the hub. Peering is free to create, and free for data in the same Availability Zone.
- **Click 2:** One good news item: since 2024, inbound security group rules can reference a group across the hub, in the same Region, once the option is on at the gateway and at the attachment.

## Slide 35 - One hub for every VPC and the way home

About 30 seconds. One step.

- **On entry:** Part four in three tiles. One hub, one attachment per VPC. Transitive routing, kept apart by route tables. And one shared way out, plus one line home to the data center. So which one do you pick?

## Slide 36 - Peering costs less in dollars; the hub pays back in effort as VPCs grow

About 1.5 minutes. Three steps: on entry, then 2 clicks.

- **On entry:** Same traffic, Singapore prices, two shapes of cost. Three VPCs: peering costs about 10 dollars a month; the hub about 183. Three peerings against three attachments to manage.
- **Click 1:** Ten VPCs: peering still about 10 dollars, the hub about 541. But now forty-five peerings to manage, against ten attachments.
- **Click 2:** So peering is cheaper on the bill, always. The hub pays back in effort, as the VPCs grow. Pay in dollars, or pay in effort.

## Slide 37 - Count your VPCs, check the traffic, then pick

About 1.5 minutes. Six steps: on entry, then 5 clicks.

- **On entry:** Here is the whole talk as one table. Look at your diagram and walk down the rows.
- **Click 1:** Two or three VPCs, and no traffic passing through: peering. Cheap, fast, simple.
- **Click 2:** Many VPCs, or traffic that must pass through: Transit Gateway.
- **Click 3:** Dev and prod must stay apart: Transit Gateway route tables.
- **Click 4:** A shared way out, or your own data center: Transit Gateway, with centralized egress, VPN or Direct Connect.
- **Click 5:** And a bank, or any regulated workload where every flow must be inspected: Transit Gateway first, from day one, because peering traffic goes around the inspection VPC.

## Slide 38 - Questions?

Open time. One step.

- **On entry:** That is all I have. Questions? Anything about peering, the hub, the bank network, or the prices.

## Slide 39 - Thank you for staying connected through every hop

About 30 seconds. One step.

- **On entry:** Thank you for staying connected through every hop of this talk. If you want the slides or want to keep talking, the QR codes take you to my LinkedIn and GitHub. Thank you.
