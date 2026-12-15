/* Home: loader, hero, and the chapters where each bird flies in and lands on its branch. */
(() => {
  "use strict";
  const { $, $$, reduce, fine } = EB;

  /* chapters (previews only; the full list lives on birds.html) */
  const host = $("#chapters");
  BIRDS.forEach((b, i) => {
    const s = document.createElement("section");
    s.className = `chap chap--${b.side}`; s.id = b.id;
    s.style.setProperty("--c1", b.c1); s.style.setProperty("--c2", b.c2);
    s.innerHTML = `
      <div class="chap__panel">
        <div class="chap__glow"></div>
        <p class="chap__giant" aria-hidden="true">${b.giant}</p>
        <p class="chap__no">${String(i + 1).padStart(2, "0")} / ${String(BIRDS.length).padStart(2, "0")}</p>
        <div class="chap__info">
          <p class="chap__tag">${b.tag}</p>
          <h3 class="chap__name">${b.name}</h3>
          <p class="chap__line">${b.line}</p>
          <p class="chap__keys">${b.keys.map((k) => `<span>${k}</span>`).join("")}</p>
          <a class="chap__more" href="birds.html#${b.id}" data-page>More on the ${b.name.toLowerCase()} →</a>
        </div>
      </div>
      <div class="perch${b.ownBranch ? " perch--own" : ""}${b.front ? " perch--front" : ""}${b.big ? " perch--big" : ""}">
        ${b.ownBranch ? "" : '<img class="perch__branch" src="img/branch.webp" alt="">'}
        <div class="perch__bird tilt"><img src="img/birds/${b.img}.webp" alt="${b.name} perched on a branch" loading="lazy"></div>
        <i class="perch__shadow"></i>
      </div>`;
    host.appendChild(s);
  });
  // links added after common.js ran
  $$("#chapters a[data-page]").forEach(EB.bindPage);

  /* pointer depth */
  if (fine && !reduce) addEventListener("pointermove", (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    $$(".tilt").forEach((el) => gsap.to(el, { x: x * 22, y: y * 14, rotationY: x * 8, rotationX: -y * 6, transformPerspective: 900, duration: 0.9, ease: "power3.out", overwrite: "auto" }));
    $$(".hero__glow, .chap__glow").forEach((el) => gsap.to(el, { x: -x * 40, y: -y * 30, duration: 1.4, ease: "power3.out", overwrite: "auto" }));
  });

  /* ---------- loader: a real feather drifts down, the name writes in, a macaw glides in and holds ---------- */
  const loader = $("#loader"), pct = $("#pct");
  const imgs = $$("img").filter((i) => i.loading !== "lazy");
  let n = 0; const total = Math.max(imgs.length, 1);
  const tick = () => { n++; pct.textContent = Math.min(100, Math.round((n / total) * 100)); };
  imgs.forEach((i) => (i.complete ? tick() : (i.addEventListener("load", tick, { once: true }), i.addEventListener("error", tick, { once: true }))));
  let started = false;
  function start() {
    if (started) return; started = true; pct.textContent = 100;
    if (EB.arrived) { loader.remove(); document.body.classList.remove("is-loading"); EB.lenis && EB.lenis.start(); ScrollTrigger.refresh(); return heroIn(0.4); }
    EB.lenis && EB.lenis.stop();
    const finish = () => { loader.remove(); document.body.classList.remove("is-loading"); EB.lenis && EB.lenis.start(); ScrollTrigger.refresh(); };
    if (reduce) { gsap.to(loader, { opacity: 0, duration: 0.3, onComplete: finish }); return heroIn(0); }
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(".loader__feather", { y: "-40vh", x: "-6vw", rotation: -40 },
        { keyframes: [{ y: "-6vh", x: "5vw", rotation: 12, duration: 0.75, ease: "sine.inOut" }, { y: "20vh", x: "-3vw", rotation: -18, duration: 0.75, ease: "sine.inOut" }] })
      .to(".loader__name span", { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power3.inOut" }, 0.45)
      .to(".loader__name em", { opacity: 1, duration: 0.6 }, 0.95)
      .to([".loader__feather", ".loader__name", ".loader__pct"], { opacity: 0, y: "-=20", duration: 0.5 }, 1.55)
      .fromTo("#loaderBird", { xPercent: -50, yPercent: -50, x: "-8vw", y: "6vh", scale: 0.7, rotation: -6, opacity: 0 },
        { x: 0, y: 0, scale: 1, rotation: -2, opacity: 1, duration: 0.9, ease: "power3.out" }, 1.6)
      .to("#loaderBird", { y: "-=10", rotation: 0, duration: 1.2, ease: "sine.inOut" }, 2.5)
      .to(loader, { opacity: 0, duration: 0.6 }, 3.6);
    heroIn(3.55);
  }
  function heroIn(d) {
    gsap.from(".giant__l", { yPercent: 40, opacity: 0, duration: 1.2, stagger: 0.12, ease: "expo.out", delay: d });
    gsap.from(".perch--hero .perch__branch", { xPercent: 30, opacity: 0, duration: 1.1, ease: "power3.out", delay: d });
    gsap.from(".perch--hero .perch__bird", { y: -80, opacity: 0, duration: 1, ease: "power3.out", delay: d + 0.25 });
    gsap.from(".hero__copy", { y: 30, opacity: 0, duration: 1, ease: "power3.out", delay: d + 0.45 });
  }
  addEventListener("load", () => setTimeout(start, 300));
  setTimeout(start, 4500);

  /* ---------- giant words sized so the bird only overlaps the edge of the last letter, never a whole one ---------- */
  function fit(el, avail, max) {
    el.style.fontSize = "100px";
    const w = el.scrollWidth || 1;
    el.style.fontSize = Math.min(max, (100 * avail) / w) + "px";
  }
  function layout() {
    const m = innerWidth <= 900;
    const hp = $(".hero__panel");
    $$(".giant__l").forEach((l) => fit(l, hp.clientWidth * (m ? 0.86 : 0.555), 240));
    $$(".chap").forEach((c, i) => {
      const p = $(".chap__panel", c), g = $(".chap__giant", c);
      fit(g, p.clientWidth * (m ? 0.86 : (BIRDS[i].fitW || 0.52)), 200);
      const perch = $(".perch", c);
      if (m) { // on phones the bird sits under the name
        const top = g.getBoundingClientRect().bottom - c.getBoundingClientRect().top - 18;
        perch.style.top = top + "px";
      } else perch.style.top = "";
    });
    if (m) {
      const gb = $(".giant").getBoundingClientRect().bottom - $(".hero").getBoundingClientRect().top;
      $(".perch--hero").style.top = gb - 24 + "px";
    } else $(".perch--hero").style.top = "";
  }
  layout();
  document.fonts && document.fonts.ready.then(layout);
  addEventListener("resize", layout);

  /* ---------- chapter reveals (simple version: the perched bird drops onto its branch as you scroll) ---------- */
  $$(".chap").forEach((c) => {
    const side = c.classList.contains("chap--left") ? -1 : 1;
    const tl = gsap.timeline({ scrollTrigger: { trigger: c, start: "top 70%", end: "top 10%", scrub: 0.8 } });
    tl.from($(".chap__giant", c), { xPercent: 18 * side, opacity: 0, ease: "none" }, 0)
      .from($(".chap__glow", c), { scale: 0.4, opacity: 0, ease: "none" }, 0)
      .from($(".perch__bird", c), { y: -220, x: 260 * side, rotation: -14 * side, scale: 0.75, opacity: 0, ease: "power2.out" }, 0.1)
      .from($$(".chap__info > *", c), { y: 40, opacity: 0, stagger: 0.05, ease: "none" }, 0.25);
    gsap.to($(".chap__giant", c), { xPercent: -6 * side, ease: "none", scrollTrigger: { trigger: c, start: "top top", end: "bottom top", scrub: true } });
  });

  /* ---------- snap: the bird chapters settle one per screen (desktop) ---------- */
  ScrollTrigger.matchMedia({
    "(min-width: 901px)": () => {
      const chaps = $$(".chap");
      const st = ScrollTrigger.create({
        trigger: "#chapters", start: "top top", end: "bottom bottom",
        snap: {
          snapTo: (v) => {
            const s = st.start, e = st.end, y = s + v * (e - s);
            let best = chaps[0].offsetTop, d = Infinity;
            chaps.forEach((c) => { const t = c.getBoundingClientRect().top + scrollY; if (Math.abs(t - y) < d) { d = Math.abs(t - y); best = t; } });
            return Math.min(1, Math.max(0, (best - s) / (e - s)));
          },
          duration: { min: 0.35, max: 0.8 }, delay: 0.12, ease: "power2.inOut", inertia: false
        }
      });
    }
  });

  /* teasers */
  $$(".teaser").forEach((t) => gsap.from(t.children, { y: 50, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: t, start: "top 80%", once: true } }));
  gsap.from(".why-strip p", { y: 60, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".why-strip", start: "top 85%", once: true } });
  gsap.from(".how-strip li", { xPercent: -30, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".how-strip", start: "top 85%", once: true } });
    /* ---------- gliding bird between bird displays (no flapping, as in the first version) ---------- */
  const guide = $("#guide"), gImg = $("#guideImg"), gChaps = $$("#chapters .chap");
  const flyImgs = ["scarlet-fly", "macaw-fly", "white-fly", "green-fly", "sun-fly"];
  // laptop / desktop only: hidden on phones and tablets (CSS hides it there too)
  if (guide && !reduce) ScrollTrigger.matchMedia({ "(min-width: 1025px) and (hover: hover) and (pointer: fine)": () => gChaps.forEach((c, i) => {
    if (i === gChaps.length - 1) return;
    const fromLeft = c.classList.contains("chap--left");
    const src = `img/fly/${flyImgs[i % flyImgs.length]}.webp`;
    ScrollTrigger.create({
      trigger: c, start: "bottom 85%", end: "bottom 5%", scrub: 0.6,
      onEnter: () => { gImg.src = src; }, onEnterBack: () => { gImg.src = src; },
      onUpdate: (self) => {
        const p = self.progress, w = innerWidth, h = innerHeight;
        const sx = fromLeft ? w * 0.12 : w * 0.7, ex = fromLeft ? w * 0.62 : w * 0.08;
        const x = sx + (ex - sx) * p;
        const y = h * 0.15 + Math.sin(p * Math.PI) * h * 0.35 - p * h * 0.05;
        const flip = ex > sx ? 1 : -1;
        gsap.set(guide, { x, y, opacity: p < 0.08 ? p / 0.08 : p > 0.92 ? (1 - p) / 0.08 : 1, scaleX: flip, rotation: (p - 0.5) * 18 * flip });
      },
      onLeave: () => gsap.set(guide, { opacity: 0 }), onLeaveBack: () => gsap.set(guide, { opacity: 0 })
    });
  }) });
  gsap.to(".hero .giant", { yPercent: 18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  addEventListener("resize", () => ScrollTrigger.refresh());
})();
