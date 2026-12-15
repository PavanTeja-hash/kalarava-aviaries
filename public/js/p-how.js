/* How it works: the page pins and slides sideways along a branch while a conure hops from step to step. */
(() => {
  const { $, $$, reduce } = EB;
  gsap.from(".pg__h .ln > *", { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "expo.out", delay: 0.35 });
  const track = $("#track"), steps = $$(".trail__step"), hop = $("#hopper");
  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    const dist = () => track.scrollWidth - innerWidth;
    const tl = gsap.timeline({ scrollTrigger: { trigger: "#trail", start: "top top", end: () => "+=" + dist(), pin: ".trail__pin", scrub: 0.6, invalidateOnRefresh: true } });
    tl.to(track, { x: () => -dist(), ease: "none" }, 0);
    // hopping: four arcs, one per step
    steps.forEach((s, i) => {
      if (!i) return;
      const t0 = (i - 1) / (steps.length - 1), d = 1 / (steps.length - 1);
      tl.to(hop, { x: () => s.offsetLeft - steps[0].offsetLeft, duration: d, ease: "none" }, t0)
        .to(hop, { y: -120, duration: d / 2, ease: "power2.out" }, t0)
        .to(hop, { y: 0, duration: d / 2, ease: "power2.in" }, t0 + d / 2);
    });
    steps.forEach((s) => gsap.from(s.children, { y: 50, opacity: 0, stagger: 0.08, scrollTrigger: { trigger: s, containerAnimation: tl, start: "left 80%", end: "left 50%", scrub: true } }));
  });
  mm.add("(max-width: 900px)", () => {
    steps.forEach((s) => gsap.from(s.children, { y: 40, opacity: 0, stagger: 0.08, duration: 0.8, scrollTrigger: { trigger: s, start: "top 85%", once: true } }));
  });
  gsap.from(".notes2 p b", { color: "rgba(243,239,230,.35)", duration: 0.6, stagger: 0.08, scrollTrigger: { trigger: ".notes2", start: "top 70%", once: true } });

  BIRDS.forEach((b) => { const o = document.createElement("option"); o.textContent = `a ${b.name}`; $("#rbird").appendChild(o); });
  $("#rform").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, err = $(".lineform__err", f);
    const name = f.name.value.trim(), phone = f.phone.value.replace(/\D/g, "");
    if (!name) return (err.textContent = "Please add your name.");
    if (phone.length < 10) return (err.textContent = "Please add a 10 digit phone number.");
    err.textContent = "";
    open(EB.wa(`Hi Kalarava! I'm ${name}${f.city.value ? " from " + f.city.value.trim() : ""}. I'd love ${f.bird.value}. Please call me on ${phone}.`), "_blank", "noopener");
  });
  if (location.hash) setTimeout(() => EB.go(location.hash), 700);
})();
