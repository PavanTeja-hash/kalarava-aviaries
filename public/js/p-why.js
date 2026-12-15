/* Why us: each number scales up from small as it scrolls in and counts like an odometer. */
(() => {
  const { $, $$ } = EB;
  gsap.from(".pg__h .ln > *", { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "expo.out", delay: 0.35 });
  $$(".fact").forEach((f) => {
    const n = $(".fact__n", f);
    gsap.fromTo(n, { scale: 0.45, opacity: 0.15, filter: "blur(10px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", ease: "none", scrollTrigger: { trigger: f, start: "top 90%", end: "top 35%", scrub: true } });
    gsap.from($$(".fact__t > *", f), { y: 40, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: f, start: "top 65%", once: true } });
    if (n.dataset.n !== undefined) {
      const to = +n.dataset.n, suf = n.dataset.suf || "", o = { v: to === 0 ? 9 : 0 };
      ScrollTrigger.create({ trigger: f, start: "top 70%", once: true, onEnter: () => gsap.to(o, { v: to, duration: 1.6, ease: "power2.out", onUpdate: () => (n.textContent = Math.round(o.v) + suf) }) });
    }
  });
})();
