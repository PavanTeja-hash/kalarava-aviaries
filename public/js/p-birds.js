/* The birds: names fill with colour as you scroll; hovering a name floats the bird beside the cursor. */
(() => {
  const { $, $$, reduce, fine } = EB;
  const host = $("#roster");
  BIRDS.forEach((b, i) => {
    const r = document.createElement("article");
    r.className = "row"; r.id = b.id; r.style.setProperty("--c1", b.c1); r.dataset.img = b.img;
    r.innerHTML = `
      <p class="row__no">${String(i + 1).padStart(2, "0")}</p>
      <h2 class="row__name"><span class="row__out">${b.name}</span><span class="row__fill" aria-hidden="true">${b.name}</span></h2>
      <p class="row__from"><span>from</span>${b.from}</p>
      <p class="row__keys">${b.keys.join(" · ")}</p><p class="row__facts"><span><b>${b.size}</b>length</span><span><b>${b.life}</b>can live</span><span><b>${["Quiet","Chatty","Talker"][b.talk]}</b>voice</span><span><b>${["Apartment","Home","Big space"][b.space]}</b>needs</span></p>
      <p class="row__prices">${b.prices.map(([k, v]) => `${k} <b>${v}</b>`).join('<i>/</i>')}. ${b.more}</p>
      <img class="row__bird" src="img/birds/${b.img}.webp" alt="" loading="lazy">
      <a class="row__ask" href="${EB.wa(`Hi Kalarava! I'm interested in a ${b.name}.`)}" target="_blank" rel="noopener">Ask about a ${b.name} →</a>`;
    host.appendChild(r);
  });
  gsap.from(".pg__h .ln > *", { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "expo.out", delay: 0.35 });
  $$(".row").forEach((r) => {
    gsap.fromTo($(".row__fill", r), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: r, start: "top 85%", end: "top 35%", scrub: true } });
    gsap.from([$(".row__from", r), $(".row__keys", r), $(".row__prices", r), $(".row__ask", r)], { y: 30, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: r, start: "top 70%", once: true } });
  });
  // cursor-follow bird on desktop
  const peek = $("#peek"), pimg = $("img", peek);
  if (fine && !reduce) {
    let on = null;
    $$(".row").forEach((r) => {
      r.addEventListener("pointerenter", () => { on = r; pimg.src = `img/birds/${r.dataset.img}.webp`; gsap.to(peek, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }); });
      r.addEventListener("pointerleave", () => { on = null; gsap.to(peek, { opacity: 0, scale: 0.6, duration: 0.3 }); });
    });
    addEventListener("pointermove", (e) => gsap.to(peek, { x: e.clientX + 30, y: e.clientY - 150, rotation: (e.movementX || 0) * 0.6, duration: 0.6, ease: "power3.out" }));
  }
  if (location.hash) setTimeout(() => EB.go(location.hash), 700);
})();
