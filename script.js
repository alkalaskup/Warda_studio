// ⚙️ Número de WhatsApp de la academia
// Formato internacional sin "+", espacios ni guiones (52 = México)
const WHATSAPP_NUMBER = "528442811819";

// Año del footer
document.getElementById("year").textContent = new Date().getFullYear();

// Nav con fondo al hacer scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Menú móvil
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Formulario → enlace de WhatsApp con el mensaje listo
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
const send = document.getElementById("waSend");
const motivo = document.getElementById("motivo");
const nombreField = form.nombre.closest(".field");

function buildLink() {
  const nombre = form.nombre.value.trim();
  const mensaje = form.mensaje.value.trim();
  const texto =
    `Hola Warda Studio 🌹${nombre ? `, soy ${nombre}` : ""}.\n` +
    `Me gustaría información sobre: ${motivo.value}.` +
    (mensaje ? `\n\n${mensaje}` : "");
  send.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
}

form.addEventListener("input", buildLink);
form.addEventListener("change", buildLink);
form.addEventListener("submit", (e) => e.preventDefault());

send.addEventListener("click", (e) => {
  if (!form.nombre.value.trim()) {
    e.preventDefault();
    nombreField.classList.add("has-error");
    note.textContent = "Por favor, escribe tu nombre.";
    form.nombre.focus();
    return;
  }
  nombreField.classList.remove("has-error");
  note.textContent = "Se abrirá WhatsApp con tu mensaje listo. Solo presiona enviar.";
});

// Botones que preseleccionan el motivo del formulario
document.querySelectorAll("[data-motivo]").forEach((el) =>
  el.addEventListener("click", () => { motivo.value = el.dataset.motivo; buildLink(); })
);

buildLink();
