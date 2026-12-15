/* Shared: smooth scroll, nav, menu, and the four page-change animations. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.EB = { $, $$, reduce, fine: matchMedia("(hover: hover) and (pointer: fine)").matches, WA: "919000000000" };
  EB.wa = (t) => `https://wa.me/${EB.WA}?text=${encodeURIComponent(t)}`;
  if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* smooth scroll */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    window.__lenis = lenis;
    if (window.ScrollTrigger) lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  EB.lenis = lenis;
  EB.go = (sel) => {
    const el = typeof sel === "string" ? $(sel) : sel; if (!el) return;
    if (lenis) {
      const y = el.getBoundingClientRect().top + scrollY;
      if (Math.abs(y - scrollY) > innerHeight * 3) lenis.scrollTo(y - innerHeight * 0.6, { immediate: true });
      lenis.scrollTo(el, { offset: el.id === "top" ? 0 : -10, duration: 1.1 });
    } else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  /* nav */
  const nav = $("#nav"), pill = $(".pill");
  const onScroll = () => {
    nav && nav.classList.toggle("is-solid", scrollY > 40);
    pill && pill.classList.toggle("on", scrollY > innerHeight * 0.7 && scrollY < document.body.scrollHeight - innerHeight * 1.5);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const here = location.pathname.split("/").pop().replace(".html", "") || "index";
  $$(".nav__links a, .menu a").forEach((a) => { if ((a.getAttribute("href") || "").replace(".html", "") === here) a.classList.add("is-on"); });
  const burger = $(".nav__burger"), menu = $("#menu");
  const closeMenu = () => { if (!menu) return; menu.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-hidden", "true"); lenis && lenis.start(); };
  EB.closeMenu = closeMenu;
  burger && burger.addEventListener("click", () => {
    const open = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", open); burger.setAttribute("aria-expanded", String(open)); menu.setAttribute("aria-hidden", String(!open));
    open ? lenis && lenis.stop() : lenis && lenis.start();
  });

  /* back to top */
  $$("[data-top]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); lenis ? lenis.scrollTo(0, { duration: 1.4 }) : scrollTo({ top: 0, behavior: "smooth" }); }));

  /* in-page anchors */
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const h = a.getAttribute("href"); if (h.length < 2 || a.hasAttribute("data-top")) return;
    e.preventDefault(); closeMenu(); EB.go(h);
  }));

  /* ---------------- page transitions ----------------
     Two only, alternating by page: into the macaw's eye, and a curtain of real feathers. */
  const TR = { "index": "eye", "birds": "eye", "match": "feather", "why": "eye", "how": "feather" };
  const layer = document.createElement("div");
  layer.className = "tr"; layer.setAttribute("aria-hidden", "true");
  layer.innerHTML = `
    <div class="tr__feathers"><div class="tr__dark"></div></div>
    <div class="tr__eye"><img src="img/eye.webp" alt=""><i></i></div>`;
  document.body.appendChild(layer);
  const feathersHost = $(".tr__feathers", layer);
  const N = innerWidth < 700 ? 34 : 56;
  for (let i = 0; i < N; i++) {
    const f = document.createElement("img");
    f.src = `img/feather-${(i % 3) + 1}.webp`; f.alt = ""; f.className = "tr__f";
    feathersHost.appendChild(f);
  }
  const fs = $$(".tr__f", layer);
  // spread feathers on a jittered grid so the screen is covered evenly
  function plan() {
    const cols = Math.ceil(Math.sqrt(N * innerWidth / innerHeight)), rows = Math.ceil(N / cols);
    return fs.map((_, i) => ({
      x: ((i % cols) + 0.15 + Math.random() * 0.7) / cols * innerWidth - 50,
      y: (Math.floor(i / cols) + 0.1 + Math.random() * 0.8) / rows * innerHeight - 90,
      r: Math.random() * 360, s: 0.8 + Math.random() * 0.7
    }));
  }

  function out(kind, href) {
    if (reduce) return (location.href = href);
    lenis && lenis.stop();
    layer.className = `tr is-${kind}`;
    const done = () => { sessionStorage.setItem("eb-tr", kind); location.href = href; };
    const tl = gsap.timeline({ onComplete: done });
    if (kind === "feather") {
      const P = plan();
      sessionStorage.setItem("eb-fp", JSON.stringify(P));
      fs.forEach((f, i) => gsap.set(f, { x: P[i].x + (Math.random() - 0.5) * 200, y: -260 - Math.random() * innerHeight * 0.6, rotation: P[i].r - 120, scale: P[i].s, opacity: 1 }));
      tl.to(fs, { x: (i) => P[i].x, y: (i) => P[i].y, rotation: (i) => P[i].r, duration: 1.1, ease: "power2.out", stagger: { each: 0.01, from: "random" } }, 0)
        .fromTo(".tr__dark", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.75)
        .to({}, { duration: 0.15 });
    } else {
      tl.fromTo(".tr__eye", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0)
        .fromTo(".tr__eye img", { scale: 1 }, { scale: 16, duration: 1.15, ease: "power3.in" }, 0.05)
        .fromTo(".tr__eye i", { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 40, duration: 0.45, ease: "power2.in" }, 0.85);
    }
  }
  function inAnim() {
    const kind = sessionStorage.getItem("eb-tr"); sessionStorage.removeItem("eb-tr");
    if (!kind || reduce) return;
    layer.className = `tr is-${kind} is-in`;
    const tl = gsap.timeline({ onComplete: () => { layer.className = "tr"; } });
    if (kind === "feather") {
      let P = null; try { P = JSON.parse(sessionStorage.getItem("eb-fp")); } catch (e) {}
      if (!P || P.length !== fs.length) P = plan();
      // the feathers start exactly where they settled on the last page, then lift away
      fs.forEach((f, i) => gsap.set(f, { x: P[i].x, y: P[i].y, rotation: P[i].r, scale: P[i].s, opacity: 1 }));
      gsap.set(".tr__dark", { opacity: 1 });
      tl.to(".tr__dark", { opacity: 0, duration: 0.6 }, 0.25)
        .to(fs, { y: (i) => P[i].y - innerHeight * (0.9 + Math.random() * 0.6), x: (i) => P[i].x + (Math.random() - 0.4) * 300, rotation: (i) => P[i].r + 160, opacity: 0, duration: 1.3, ease: "power2.in", stagger: { each: 0.008, from: "center" } }, 0.15);
    } else {
      gsap.set(".tr__eye img", { opacity: 0 });
      tl.fromTo(".tr__eye", { clipPath: "circle(150% at 50% 50%)", opacity: 1 }, { clipPath: "circle(0% at 50% 50%)", duration: 1.05, ease: "power3.inOut" }, 0.05)
        .set(".tr__eye", { clearProps: "clipPath" }).set(".tr__eye img", { opacity: 1 });
      gsap.set(".tr__eye i", { opacity: 1, scale: 40 });
    }
  }
  inAnim();
  addEventListener("pageshow", (e) => { if (e.persisted) { layer.className = "tr"; lenis && lenis.start(); } });

  EB.bindPage = (a) => a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); closeMenu();
    const href = a.getAttribute("href"), key = href.split("#")[0].replace(".html", "") || "index";
    out(TR[key] || "eye", href);
  });
  $$("a[data-page]").forEach(EB.bindPage);
})();
