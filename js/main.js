// ByB Jurídicos — interacciones del sitio

// Número principal de WhatsApp (indicativo de Colombia, sin espacios ni +)
const WHATSAPP_PRINCIPAL = "573164380502";

const waUrl = (texto, numero = WHATSAPP_PRINCIPAL) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

// Enlaces de WhatsApp con mensaje prellenado
document.querySelectorAll("[data-wa]").forEach((el) => {
  el.href = waUrl(el.dataset.wa, el.dataset.waNum || WHATSAPP_PRINCIPAL);
  el.target = "_blank";
  el.rel = "noopener";
});

// Formulario: arma el mensaje y abre WhatsApp
const form = document.getElementById("case-form");
if (form) {
  const error = form.querySelector(".form-error");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const nombre = (d.get("nombre") || "").trim();
    const mensaje = (d.get("mensaje") || "").trim();
    form.nombre.classList.toggle("invalid", !nombre);
    form.mensaje.classList.toggle("invalid", !mensaje);
    if (!nombre || !mensaje) {
      error.hidden = false;
      (!nombre ? form.nombre : form.mensaje).focus();
      return;
    }
    error.hidden = true;
    const ciudad = (d.get("ciudad") || "").trim();
    const texto =
      `Hola, ByB Jurídicos. Mi nombre es ${nombre}` +
      (ciudad ? `, escribo desde ${ciudad}` : "") +
      `.\nÁrea: ${d.get("area")}\n\n${mensaje}`;
    window.open(waUrl(texto), "_blank", "noopener");
  });
  form.querySelectorAll("input, textarea").forEach((f) =>
    f.addEventListener("input", () => f.classList.remove("invalid"))
  );
}

// Navegación: estado al hacer scroll, barra de progreso y barra móvil
const navWrap = document.querySelector(".nav-wrap");
const progress = document.querySelector(".progress span");
const mobileBar = document.querySelector(".mobile-bar");
const onScroll = () => {
  const y = window.scrollY;
  navWrap.classList.toggle("scrolled", y > 20);
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  mobileBar.classList.toggle("show", y > 500);
};
onScroll();
addEventListener("scroll", onScroll, { passive: true });

// Menú móvil
const toggle = document.querySelector(".nav-toggle");
const links = document.getElementById("nav-links");
const setMenu = (open) => {
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
};
toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Sección activa en el menú
const spyLinks = [...document.querySelectorAll("[data-spy]")];
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        spyLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${en.target.id}`));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  spyLinks.forEach((l) => { const s = document.querySelector(l.getAttribute("href")); if (s) spy.observe(s); });
}

// Cuadrícula de días (sección "Por qué")
const grid = document.querySelector(".days-grid");
if (grid) {
  const total = 45;
  for (let i = 0; i < total; i++) grid.appendChild(document.createElement("i"));
  const cells = [...grid.children];
  const fill = () => cells.forEach((c, i) => {
    setTimeout(() => c.classList.add(i === total - 1 ? "last" : "on"), i * 28);
  });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { fill(); io.disconnect(); } }, { threshold: .4 });
    io.observe(grid);
  } else fill();
}

// Animación de entrada
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: .1, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
} else {
  items.forEach((el) => el.classList.add("in"));
}

// Barra de progreso de la tarjeta de la portada
requestAnimationFrame(() => document.querySelector(".hero").classList.add("ready"));

// Año actual
document.getElementById("year").textContent = new Date().getFullYear();
