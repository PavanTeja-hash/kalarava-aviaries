/* Find your bird: one big question at a time, answers as giant words, then the matches fly in. */
(() => {
  const { $, $$ } = EB;
  const Q = [
    { k: "talk", q: "Should it talk?", a: [["Not needed", 0], ["A few words", 1], ["A real talker", 2]], c: "#7ed957" },
    { k: "space", q: "Your space?", a: [["Apartment", 0], ["Large home", 1], ["Villa or farm", 2]], c: "#6fb6ff" },
    { k: "time", q: "Time each day?", a: [["Under an hour", 0], ["One to three hours", 1], ["Most of the day", 2]], c: "#ffb12b" },
    { k: "budget", q: "Your budget?", a: [["Under ₹25,000", 0], ["Up to ₹1 lakh", 1], ["Above ₹1 lakh", 2]], c: "#ff5aa5" }
  ];
  const stage = $("#stage"), bar = $("#bar"), stepNo = $("#stepNo"), root = $(".finder");
  const ans = {};
  function show(i) {
    const q = Q[i]; root.style.setProperty("--c1", q.c);
    stepNo.textContent = String(i + 1).padStart(2, "0");
    bar.style.width = `${(i / Q.length) * 100}%`;
    stage.innerHTML = `<h1 class="finder__q">${q.q.split(" ").map((w) => `<span class="w"><span>${w}</span></span>`).join(" ")}</h1>
      <div class="finder__a">${q.a.map(([t, v]) => `<button type="button" data-v="${v}"><span>${t}</span></button>`).join("")}</div>`;
    gsap.from($$(".finder__q .w > span", stage), { yPercent: 110, duration: 0.9, stagger: 0.06, ease: "expo.out" });
    gsap.from($$(".finder__a button", stage), { x: -60, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", delay: 0.2 });
    $$(".finder__a button", stage).forEach((b) => b.addEventListener("click", () => {
      ans[q.k] = +b.dataset.v;
      $$(".finder__a button", stage).forEach((x) => x !== b && gsap.to(x, { opacity: 0, x: 60, duration: 0.4 }));
      gsap.to(b, { scale: 1.12, color: "var(--c1)", duration: 0.4, ease: "back.out(2)" });
      gsap.to(stage.children, { y: -40, opacity: 0, duration: 0.45, delay: 0.45, onComplete: () => (i + 1 < Q.length ? show(i + 1) : results()) });
    }));
  }
  function results() {
    bar.style.width = "100%"; $(".finder__step").style.opacity = 0;
    const top = BIRDS.map((b) => {
      let s = -Math.abs(b.talk - ans.talk) * 1.2 - Math.max(0, b.space - ans.space) * 2.2 - Math.max(0, b.time - ans.time) * 1.4 - Math.max(0, b.budget - ans.budget) * 3 - Math.max(0, ans.budget - b.budget) * 0.4;
      return { b, s };
    }).sort((a, z) => z.s - a.s).slice(0, 3);
    root.style.setProperty("--c1", top[0].b.c1);
    stage.innerHTML = `<h1 class="finder__q"><span class="w"><span>Your</span></span> <span class="w"><span><em>matches.</em></span></span></h1>
      <div class="matches">${top.map(({ b }, k) => `
        <a class="m" style="--c1:${b.c1}" href="${EB.wa(`Hi Kalarava! The bird finder suggested a ${b.name}. Can you tell me more?`)}" target="_blank" rel="noopener">
          <span class="m__rank">${k + 1}</span><img src="img/birds/${b.img}.webp" alt=""><span class="m__name">${b.name}</span><span class="m__from">from ${b.from}</span><span class="m__go">Ask on WhatsApp →</span></a>`).join("")}</div>
      <button type="button" class="finder__again">Start again</button>`;
    gsap.from($$(".finder__q .w > span", stage), { yPercent: 110, duration: 0.9, stagger: 0.08, ease: "expo.out" });
    gsap.from($$(".m img", stage), { y: -300, x: -120, rotation: -25, opacity: 0, duration: 1.1, stagger: 0.15, ease: "back.out(1.4)", delay: 0.2 });
    gsap.from($$(".m span", stage), { y: 20, opacity: 0, duration: 0.6, stagger: 0.04, delay: 0.7 });
    $(".finder__again", stage).addEventListener("click", () => { $(".finder__step").style.opacity = 1; show(0); });
  }
  show(0);
})();
