const CONFIG = {
  whatsapp: "573000000000",
  whatsappVisible: "300 000 0000",
  instagram: "tu_usuario",
  mensajeBase: "Hola, quiero información sobre sus perfumes."
};

const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
const urlWhatsapp = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

$$("[data-whatsapp]").forEach(a => { a.href = urlWhatsapp(CONFIG.mensajeBase); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-instagram]").forEach(a => a.href = `https://instagram.com/${CONFIG.instagram}`);
$("#textoWhatsapp").textContent = CONFIG.whatsappVisible;
$("#textoInstagram").textContent = "@" + CONFIG.instagram;
$("#anio").textContent = new Date().getFullYear();

$$(".chip").forEach(chip => chip.addEventListener("click", () => {
  const marca = chip.dataset.marca.replace("&amp;", "&");
  const msg = `Hola, me interesa el perfume ${chip.dataset.perfume} (${marca}). ¿Está disponible?`;
  window.open(urlWhatsapp(msg), "_blank", "noopener");
}));

const encabezado = $("#encabezado");
const alScrollear = () => encabezado.classList.toggle("encabezado--solido", window.scrollY > 40);
alScrollear();
window.addEventListener("scroll", alScrollear, { passive: true });

const boton = $("#menuBoton"), menu = $("#menu");
const cerrarMenu = () => { menu.classList.remove("abierto"); boton.setAttribute("aria-expanded", "false"); };
boton.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  boton.setAttribute("aria-expanded", String(abierto));
});
$$("a", menu).forEach(a => a.addEventListener("click", cerrarMenu));
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarMenu(); });

const enlaces = $$(".menu__enlace");
const observadorSeccion = new IntersectionObserver(entradas => {
  entradas.forEach(en => {
    if (en.isIntersecting) enlaces.forEach(a => a.classList.toggle("activo", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$(".catalogo").forEach(s => observadorSeccion.observe(s));

const observadorReveal = new IntersectionObserver((entradas, obs) => {
  entradas.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); } });
}, { threshold: 0.15 });
$$(".reveal").forEach(el => observadorReveal.observe(el));

$$("img").forEach(img => img.addEventListener("error", () => img.style.display = "none"));
