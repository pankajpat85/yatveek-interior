// WhatsApp number that receives enquiries (country code first, no + or spaces).
// If you change it, also update the WhatsApp link in the mobile bar in index.html.
const WHATSAPP = "919152519707";

const buttons = document.querySelectorAll("[data-for]");
const parts = document.querySelectorAll("[data-part]");

function show(name) {
  buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.for === name));
  parts.forEach((p) => p.classList.toggle("on", p.dataset.part === name));
}
buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.for)));
parts.forEach((p) => p.addEventListener("click", () => show(p.dataset.part)));
show("ceiling");

document.getElementById("enquiry").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const details = data.get("message").trim();
  const text =
    `Hello Yatveek Interior, I'm ${data.get("name").trim()}. I'm interested in: ${data.get("service")}.` +
    (details ? `\n\n${details}` : "");
  window.location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
});

document.getElementById("year").textContent = new Date().getFullYear();

if (document.documentElement.classList.contains("motion")) {
  // Walk-through: every photo opens as an arched doorway over the one before it.
  const walk = document.querySelector(".walk");
  const stage = walk.querySelector(".stage");
  const slides = [...walk.querySelectorAll(".slide")];
  const clamp = (n) => Math.min(1, Math.max(0, n));
  let queued = false;

  function draw() {
    queued = false;
    const top = walk.getBoundingClientRect().top;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    const pos = (-top / (walk.offsetHeight - h)) * (slides.length - 1);

    slides.forEach((slide, i) => {
      // The first doorway is already part open and finishes opening as it scrolls in.
      const p = i === 0 ? 0.55 + 0.45 * clamp(1 - top / h) : clamp((pos - (i - 1) - 0.3) / 0.7);
      const side = ((1 - p) * w) / 2;
      const radius = ((p * w) / 2) * (1 - p ** 5);
      const lift = i === 0 ? 0 : (1 - p) * h * 0.85;
      slide.style.visibility = p > 0 ? "visible" : "hidden";
      slide.style.clipPath = p < 1 ? `inset(${lift}px ${side}px 0 round ${radius}px ${radius}px 0 0)` : "none";
      // Only the open room shows its caption.
      const leaving = i < slides.length - 1 ? clamp((pos - i - 0.3) / 0.15) : 0;
      slide.lastElementChild.style.opacity = clamp((p - 0.85) / 0.15) * (1 - leaving);
      // Step forward into the current room while the next one opens.
      slide.firstElementChild.style.transform = `scale(${1 + 0.14 * clamp(pos - i)})`;
    });
  }
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(draw);
    }
  };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  draw();

  // Room drawing: sketch the lines the first time it is seen.
  const room = document.querySelector(".room");
  room.querySelectorAll("path, circle").forEach((el) => el.setAttribute("pathLength", 1));
  room.classList.add("wait");
  new IntersectionObserver(
    ([entry], observer) => {
      if (!entry.isIntersecting) return;
      room.classList.replace("wait", "draw");
      observer.disconnect();
    },
    { threshold: 0.3 }
  ).observe(room);
}
