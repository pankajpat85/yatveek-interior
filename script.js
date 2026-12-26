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
