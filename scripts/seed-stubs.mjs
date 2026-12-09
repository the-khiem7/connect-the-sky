// One-off seeding of slide/src/NN.json stubs from the accepted word outline. Skips any slide that already has a file.
import fs from "node:fs";
const S = [
 [1,"Cover","cover",null,"VPC Peering & Transit Gateway: Connecting the Sky",{file:"arc-glow.svg"}],
 [2,"Hook","opener","Opening","Two offices of one company cannot call each other until someone builds the line",{css:"bloom"}],
 [3,"VPC","content","Basics","Your app already lives inside a private network called a VPC",{css:"slate"}],
 [4,"Route table","content","Basics","The route table decides where every packet leaves your subnet",{css:"slate"}],
 [5,"Isolated","content","Basics","Two VPCs cannot talk by default, even in the same account",{css:"slate"}],
 [6,"Recap 1","recap","Recap - basics","Part 1 in three tiles",{file:"aurora-teal.svg"}],
 [7,"Bridge","opener","VPC Peering","A private bridge between two buildings beats going out through the street",{css:"bloom"}],
 [8,"Peering","content","VPC Peering","A VPC peering connection joins two VPCs as if they were one network",{css:"slate"}],
 [9,"Routes","content","VPC Peering","Peering works only after both sides add a route to each other",{css:"slate"}],
 [10,"CIDR overlap","content","VPC Peering","Overlapping address ranges make peering impossible, so plan CIDR blocks first",{css:"slate"}],
 [11,"Console","content","VPC Peering","Creating a peering takes three steps in the console: request, accept, route",{css:"slate"}],
 [12,"Recap 2","recap","Recap - peering","Part 2 in three tiles",{file:"aurora-green.svg"}],
 [13,"Not transitive","content","Limits","Peering is not transitive: A reaches B and B reaches C, yet A cannot reach C",{css:"slate"}],
 [14,"No edge routing","content","Limits","A peered VPC cannot borrow your NAT gateway or internet gateway",{css:"slate"}],
 [15,"Mesh","content","Limits","Every new VPC in a full mesh needs a peering to every other VPC",{css:"sweep"}],
 [16,"Anti-pattern","content","Limits","AWS itself calls peering more than two VPCs an anti-pattern",{css:"navy"}],
 [17,"Recap 3","recap","Recap - limits","Part 3 in three tiles",{file:"aurora-magenta.svg"}],
 [18,"Nitro card","content","Under the hood","VPC networking does not run on your server's CPU: it runs on a dedicated Nitro card",{css:"violet",overlay:"cubes.svg"}],
 [19,"Encryption","content","Under the hood","The Nitro card encrypts traffic between peered VPCs, but not through a transit gateway",{css:"violet"}],
 [20,"Recap 4","recap","Recap - Nitro","Part 4 in three tiles",{file:"aurora-gold.svg"}],
 [21,"Hub","opener","Transit Gateway","A city that outgrows its bridges builds a central station",{css:"bloom"}],
 [22,"Mesh to hub","content","Transit Gateway","Transit Gateway turns the mesh into a hub: one attachment per VPC",{css:"slate"}],
 [23,"Transitive","content","Transit Gateway","Through the hub, A reaches C: Transit Gateway routes transitively",{css:"slate"}],
 [24,"TGW route tables","content","Transit Gateway","Separate Transit Gateway route tables keep dev and prod apart on one hub",{css:"slate"}],
 [25,"Hub cost","content","Transit Gateway","The hub costs one extra hop and a charge for every hour and every gigabyte",{css:"sweep"}],
 [26,"Recap 5","recap","Recap - Transit Gateway","Part 5 in three tiles",{file:"aurora-teal.svg"}],
 [27,"Cost","content","Choosing","Peering costs less in dollars; the hub pays back in effort as VPCs grow",{css:"navy"}],
 [28,"Decide","content","Choosing","Count your VPCs, check whether traffic must pass through, then pick",{css:"navy"}],
 [29,"Closing","closing",null,"Start with a bridge, grow into a hub",{file:"light-sweep.svg"}],
];
const order = [];
for (const [n,label,layout,kicker,title,background] of S) {
  const nn = String(n).padStart(2,"0"); order.push(nn);
  const p = `slide/src/${nn}.json`;
  if (fs.existsSync(p)) continue;
  const m = { label, layout, title, background, duration: 8, fragments: [], notes: "" };
  if (kicker) m.kicker = kicker;
  if (layout === "cover" || layout === "opener" || layout === "closing") m.freeLayout = true;
  fs.writeFileSync(p, JSON.stringify(m, null, 2) + "\n");
}
if (!fs.existsSync("slide/src/deck.json")) fs.writeFileSync("slide/src/deck.json", JSON.stringify({ title: "VPC Peering & Transit Gateway: Connecting the Sky", year: 2026, slides: order }, null, 2) + "\n");
