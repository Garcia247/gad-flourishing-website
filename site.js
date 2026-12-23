"use strict";
/* ---------- Edit this part before each live session ----------
   Leave a value as "" to hide it. */
const SESSION = {
  day: "Thursday",        // "Thursday" or "Tuesday"
  time: "8:00 PM Nigerian time",       // for example "7:00 PM WAT"
  topic: "",      // this week's title, if it is not the one already on the page
  register: "https://theflourishing.com.ng/live?utm_source=gadflourishing.com&utm_medium=website#register",   // registration form link
  watch: ""       // YouTube live link, once it is ready
};
/* ------------------------------------------------------------- */
{
  const PARTS = ["M96.00 152.00C83.92 169.81 60.40 182.41 40.00 182.00C65.12 191.23 88.64 178.63 96.00 152.00ZM104.00 152.00C111.36 178.63 134.88 191.23 160.00 182.00C139.60 182.41 116.08 169.81 104.00 152.00ZM100.00 152.00C94.00 165.20 94.00 183.68 100.00 196.00C106.00 183.68 106.00 165.20 100.00 152.00Z", "M95 146C96.8 124 97.4 108 97.6 88L102.4 88C102.6 108 103.2 124 105 146Z", "M107.00 140.00C133.16 132.17 164.66 112.85 182.00 94.00C145.84 82.16 114.34 101.48 107.00 140.00ZM93.00 140.00C85.66 101.48 54.16 82.16 18.00 94.00C35.34 112.85 66.84 132.17 93.00 140.00Z", "M106.00 106.00C124.62 90.62 146.46 65.42 158.00 46.00C124.55 46.43 102.71 71.63 106.00 106.00ZM94.00 106.00C97.29 71.63 75.45 46.43 42.00 46.00C53.54 65.42 75.38 90.62 94.00 106.00Z", "M100.00 82.00C121.00 60.16 121.00 33.64 100.00 4.00C79.00 33.64 79.00 60.16 100.00 82.00Z"];
  const all = (q) => document.querySelectorAll(q);
  const draw = (svg, fill) => PARTS.forEach((d, i) => {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", d); p.style.fill = fill(i); svg.append(p);
  });
  all("[data-plant]").forEach((s) => draw(s, (i) => i === 4 ? s.dataset.bud : s.dataset.plant));

  const grow = document.getElementById("grow"), steps = [...all("#steps button")];
  if (grow) {
    const colour = (i, on) => i > on ? "#D8D2C4" : i === 4 ? "#B08A4A" : i === on ? "#143A32" : "#8FAE9C";
    const show = (on) => {
      steps.forEach((b, i) => b.setAttribute("aria-pressed", i === on));
      grow.querySelectorAll("path").forEach((p, i) => { p.style.fill = colour(i, on); });
    };
    draw(grow, (i) => colour(i, 0));
    steps.forEach((b, i) => {
      b.addEventListener("click", () => show(i));
      b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") show(i); });
    });
  }

  const s = SESSION;
  if (s.day) all("[data-when]").forEach((e) => { e.textContent = `Live online every ${s.day}` + (s.time ? `, ${s.time}` : ""); });
  /* First session: Thursday 7 January 2027, 8:00 PM in Nigeria. Afterwards this shows the next Thursday. */
  const FIRST = Date.UTC(2027, 0, 7, 19), WEEK = 6048e5, passed = Date.now() - FIRST - 9e6;
  const next = new Date(FIRST + (passed > 0 ? Math.ceil(passed / WEEK) * WEEK : 0));
  const label = passed > 0 ? "Next session" : "First session";
  const date = next.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" });
  all("[data-next]").forEach((e) => { e.textContent = `${label}: ${date}`; });
  if (s.topic) all("[data-topic]").forEach((e) => { e.textContent = s.topic; });
  if (s.register) {
    all("[data-register]").forEach((e) => { e.href = s.register; });
    all("[data-note]").forEach((e) => { e.textContent = "Registration takes about a minute."; });
  }
  if (s.watch) all("[data-watch]").forEach((e) => { e.href = s.watch; e.hidden = false; });
}
