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
     Two only: a curtain of real feathers (The birds, Find your bird, Home) and a dive into a macaw's eye (Why us, How it works).
     The cover is already in the page's HTML and positioned before first paint, so nothing flashes between pages. */
  const TR = { index: "feather", birds: "feather", match: "feather", why: "feather", how: "feather" };
  const layer = $("#tr");
  const fs = $$(".tr__f", layer), N = fs.length;
  function plan() {
    const cols = Math.ceil(Math.sqrt(N * innerWidth / innerHeight)), rows = Math.ceil(N / cols);
    return fs.map((_, i) => ({
      x: Math.round(((i % cols) + 0.15 + Math.random() * 0.7) / cols * innerWidth - 55),
      y: Math.round((Math.floor(i / cols) + 0.1 + Math.random() * 0.8) / rows * innerHeight - 95),
      r: Math.round(Math.random() * 360), s: +(0.8 + Math.random() * 0.7).toFixed(2)
    }));
  }
  const clearCover = () => document.documentElement.classList.remove("tr-feather", "tr-eye");

  function out(kind, href) {
    if (reduce) return (location.href = href);
    lenis && lenis.stop();
    document.documentElement.classList.add("tr-busy");
    layer.className = `tr is-${kind}`;
    const done = () => { sessionStorage.setItem("eb-tr", kind); location.href = href; };
    const tl = gsap.timeline({ onComplete: done });
    if (kind === "feather") {
      const P = plan();
      sessionStorage.setItem("eb-fp", JSON.stringify(P));
      fs.forEach((f, i) => gsap.set(f, { x: P[i].x + (Math.random() - 0.5) * 240, y: -280 - Math.random() * innerHeight * 0.7, rotation: P[i].r - 140, scale: P[i].s, opacity: 1 }));
      gsap.set(".tr__dark", { opacity: 0 }); gsap.set(".tr__veil", { opacity: 0 });
      tl.to(fs, { x: (i) => P[i].x, y: (i) => P[i].y, rotation: (i) => P[i].r, duration: 1.15, ease: "power2.out", stagger: { each: 0.011, from: "random" } }, 0)
        .to(".tr__dark", { opacity: 1, duration: 0.55, ease: "power1.in" }, 0.8)
        .to(".tr__veil", { opacity: 1, duration: 0.2, ease: "power1.in" }, 1.2)
        .to({}, { duration: 0.06 });
    } else {
      // starts as the whole macaw head filling the screen, dives into the eye, then the pupil opens to black
      gsap.set(".tr__eye img", { scale: 1.04, opacity: 1 });
      gsap.set(".tr__eye i", { scale: 0.05, opacity: 0 });
      tl.fromTo(".tr__eye", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out" }, 0)
        .to(".tr__eye img", { scale: 4.2, duration: 1.35, ease: "power2.in" }, 0.2)
        .set(".tr__eye i", { opacity: 1 }, 1.05)
        .fromTo(".tr__eye i", { scale: 0.6 }, { scale: 46, duration: 0.5, ease: "power2.in" }, 1.05)
        .to({}, { duration: 0.08 });
    }
  }
  function inAnim() {
    const kind = sessionStorage.getItem("eb-tr"); sessionStorage.removeItem("eb-tr");
    EB.arrived = kind;
    if (!kind || reduce) { layer.className = "tr"; clearCover(); document.documentElement.classList.remove("tr-busy"); return; }
    layer.className = `tr is-${kind} is-in`;
    clearCover();
    const tl = gsap.timeline({ paused: true, onComplete: () => { layer.className = "tr"; document.documentElement.classList.remove("tr-busy"); gsap.set(layer.querySelectorAll("*"), { clearProps: "all" }); } });
    if (kind === "feather") {
      let P = null; try { P = JSON.parse(sessionStorage.getItem("eb-fp")); } catch (e) {}
      if (!P || P.length !== N) P = plan();
      fs.forEach((f, i) => { f.style.transform = ""; gsap.set(f, { x: P[i].x, y: P[i].y, rotation: P[i].r, scale: P[i].s, opacity: 1 }); });
      gsap.set(".tr__dark", { opacity: 1 }); gsap.set(".tr__veil", { opacity: 1 });
      tl.to(".tr__veil", { opacity: 0, duration: 0.3, ease: "power1.out" }, 0)
        .to(".tr__dark", { opacity: 0, duration: 0.7, ease: "power1.out" }, 0.45)
        .to(fs, { y: (i) => P[i].y - innerHeight * (0.9 + Math.random() * 0.6), x: (i) => P[i].x + (Math.random() - 0.4) * 320, rotation: (i) => P[i].r + 160, opacity: 0, duration: 1.3, ease: "power2.in", stagger: { each: 0.008, from: "center" } }, 0.35);
      // start only once every feather is decoded and the page has painted underneath
      const ready = Promise.all(fs.map((f) => (f.decode ? f.decode().catch(() => {}) : Promise.resolve())));
      Promise.race([ready, new Promise((r) => setTimeout(r, 500))]).then(() => requestAnimationFrame(() => tl.play()));
    } else {
      const R = Math.hypot(innerWidth, innerHeight) / 2 + 30;
      const eye = $(".tr__eye", layer);
      gsap.set(eye, { "--r": "0px", opacity: 1 });
      tl.to(eye, { "--r": R + "px", duration: 1.1, ease: "power3.inOut" }, 0.15); tl.play();
    }
  }
  inAnim();
  addEventListener("pageshow", (e) => { if (e.persisted) { layer.className = "tr"; clearCover(); document.documentElement.classList.remove("tr-busy"); lenis && lenis.start(); } });

  EB.bindPage = (a) => a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); closeMenu();
    const href = a.getAttribute("href"), key = href.split("#")[0].replace(".html", "") || "index";
    out(TR[key] || "feather", href);
  });
  $$("a[data-page]").forEach(EB.bindPage);

  /* background videos: load and play only while on screen; poster only with reduced motion or Save-Data */
  const vids = $$("video[data-auto]");
  const lite = reduce || (navigator.connection && navigator.connection.saveData);
  if (vids.length && !lite && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) {
        if (v.preload !== "auto") { v.preload = "auto"; v.load(); }
        const p = v.play(); p && p.catch(() => {});
      } else v.pause();
    }), { rootMargin: "200px 0px" });
    vids.forEach((v) => { v.muted = true; io.observe(v); });
    document.addEventListener("visibilitychange", () => { if (document.hidden) vids.forEach((v) => v.pause()); });
  }
})();
