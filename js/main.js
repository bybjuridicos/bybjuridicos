// ByB Jurídicos — interacciones del sitio

// Número principal de WhatsApp (con indicativo de Colombia, sin espacios ni +)
const WHATSAPP_PRINCIPAL = "573164380502";

// Enlaces de WhatsApp con mensaje prellenado
document.querySelectorAll("[data-wa]").forEach((el) => {
  const numero = el.dataset.waNum || WHATSAPP_PRINCIPAL;
  const texto = encodeURIComponent(el.dataset.wa);
  el.href = `https://wa.me/${numero}?text=${texto}`;
  el.target = "_blank";
  el.rel = "noopener";
});

// Encabezado con fondo al hacer scroll
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Menú móvil
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("main-nav");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Animación de entrada de las secciones
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });
} else {
  items.forEach((el) => el.classList.add("in"));
}

// Año actual en el pie de página
document.getElementById("year").textContent = new Date().getFullYear();
