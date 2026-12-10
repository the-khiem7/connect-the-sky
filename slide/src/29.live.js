// Fraud's packet keeps leaving: hub, firewall, NAT gateway, internet gateway, internet. Team NAT gateways of the first beat keep sending small packets out of their VPC.
gsap.fromTo(S + "-amb", { x: 400, y: 290, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.15, ease: "none" }, { x: 560, duration: 0.3, ease: "none" }, { x: 830, duration: 0.4, ease: "none" }, { x: 1150, y: 160, duration: 0.4, ease: "none" }, { x: 1400, y: 290, duration: 0.45, ease: "none" }, { x: 1630, duration: 0.4, ease: "none" }, { opacity: 0, duration: 0.15, ease: "none" }], repeat: forever, repeatDelay: 0.9 });
for (let i = 0; i < 5; i++) {
  gsap.fromTo(S + "-nd" + i, { x: 0, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.2, ease: "none" }, { x: 80, duration: 0.9, ease: "none" }, { opacity: 0, duration: 0.2, ease: "none" }], repeat: forever, repeatDelay: 0.6, delay: i * 0.35 });
}
