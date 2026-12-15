/* =========================================================
   Pet Lovers · Funciones compartidas por todas las páginas
   (encabezado, pie, íconos, avisos, ventanas y utilidades)
   ========================================================= */

const ICON = {
  paw: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="5.2" cy="10" rx="2.2" ry="2.8"/><ellipse cx="9.3" cy="5.6" rx="2.2" ry="2.9"/><ellipse cx="14.7" cy="5.6" rx="2.2" ry="2.9"/><ellipse cx="18.8" cy="10" rx="2.2" ry="2.8"/><path d="M12 11.2c-3 0-6.4 4.2-6.4 7 0 1.9 1.4 2.8 3.2 2.8 1.3 0 2.1-.6 3.2-.6s1.9.6 3.2.6c1.8 0 3.2-.9 3.2-2.8 0-2.8-3.4-7-6.4-7z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18M12 13v6M9 16h6"/></svg>',
  bowl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 16a5 5 0 0 0 8 0"/><path d="M9 4v3M12 3v4M15 4v3"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/></svg>',
  heartFill: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
  drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z"/></svg>',
  walk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13" cy="4" r="2"/><path d="m4 22 4-9 4 3v6"/><path d="m8 13 2-6 4 2 3 3"/><path d="M10 7 7 9v3"/></svg>',
  ball: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.5 9.5h17M3.5 14.5h17"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>'
};

const NAV = [
  { id: "inicio",    txt: "Inicio",    href: "index.html" },
  { id: "adoptar",   txt: "Adoptar",   href: "index.html#mascotas" },
  { id: "cuidados",  txt: "Cuidados",  href: "cuidados.html" },
  { id: "carnet",    txt: "Carnet",    href: "carnet.html" },
  { id: "dietas",    txt: "Dietas",    href: "dietas.html" },
  { id: "historias", txt: "Historias", href: "historias.html" },
  { id: "contacto",  txt: "Contacto",  href: "index.html#formulario" }
];

/* ---------- Utilidades ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function parseFecha(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function fmtFecha(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
const MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];

function diasHasta(iso) {
  return Math.round((parseFecha(iso) - PetDB.hoy) / 86400000);
}

/* Edad en texto a partir de la fecha de nacimiento */
function edadTexto(nacimiento) {
  if (!nacimiento) return "—";
  const n = parseFecha(nacimiento), h = PetDB.hoy;
  let meses = (h.getFullYear() - n.getFullYear()) * 12 + (h.getMonth() - n.getMonth());
  if (h.getDate() < n.getDate()) meses--;
  if (meses < 1) return "Recién nacido";
  if (meses < 12) return meses + (meses === 1 ? " mes" : " meses");
  const a = Math.floor(meses / 12);
  return a + (a === 1 ? " año" : " años");
}
function edadAnios(nacimiento) {
  const n = parseFecha(nacimiento);
  return (PetDB.hoy - n) / (365.25 * 86400000);
}
function etapaDe(anios) {
  if (anios < 1) return "cachorro";
  if (anios < 8) return "adulto";
  return "senior";
}
function edadAdopcion(a) {
  if (a < 1) { const m = Math.round(a * 12); return m + (m === 1 ? " mes" : " meses"); }
  return a + (a === 1 ? " año" : " años");
}

/* Estado de una vacuna según su próxima fecha */
function estadoVacuna(v) {
  if (!v.fecha) return { clase: "pendiente", txt: "Pendiente" };
  if (!v.siguiente) return { clase: "aplicada", txt: "Aplicada" };
  const d = diasHasta(v.siguiente);
  if (d < 0) return { clase: "atrasada", txt: "Atrasada" };
  if (d <= 30) return { clase: "pronto", txt: "Toca pronto" };
  return { clase: "aplicada", txt: "Aplicada" };
}

/* ---------- Encabezado ---------- */
function renderHeader(activo) {
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="container header-inner">
      <a class="logo" href="index.html" aria-label="Pet Lovers, inicio">
        <span class="logo-paw">${ICON.paw}</span> Pet Lovers
      </a>
      <button class="menu-btn" aria-label="Abrir menú" aria-expanded="false">${ICON.menu}</button>
      <nav class="main-nav" aria-label="Principal">
        ${NAV.map(n => `<a href="${n.href}" class="${n.id === activo ? "active" : ""}" ${n.id === activo ? 'aria-current="page"' : ""}>${n.txt}</a>`).join("")}
      </nav>
      <form class="search" role="search" action="index.html">
        ${ICON.search}
        <input type="search" name="q" placeholder="Buscar por raza, edad, etc.." aria-label="Buscar mascotas" autocomplete="off">
        <div class="search-results" hidden></div>
      </form>
    </div>`;
  document.body.prepend(header);

  const btn = $(".menu-btn", header);
  btn.addEventListener("click", () => {
    const open = header.classList.toggle("nav-open");
    btn.setAttribute("aria-expanded", open);
  });

  // Búsqueda rápida con sugerencias en vivo
  const input = $(".search input", header);
  const box = $(".search-results", header);
  const params = new URLSearchParams(location.search);
  if (params.get("q")) input.value = params.get("q");

  input.addEventListener("input", () => {
    const q = input.value.trim();
    if (!q) { box.hidden = true; return; }
    const res = buscarMascotas(q).slice(0, 5);
    box.innerHTML = res.length
      ? res.map(m => `<a href="index.html?q=${encodeURIComponent(q)}#mascotas" data-id="${m.id}">
          <span class="sr-emoji tint-${m.color}">${m.emoji}</span>
          <span><b>${esc(m.nombre)}</b><small>${esc(m.raza)} · ${edadAdopcion(m.edad)}</small></span></a>`).join("")
      : `<p class="sr-empty">Sin resultados para “${esc(q)}” 🐾</p>`;
    box.hidden = false;
  });
  input.addEventListener("blur", () => setTimeout(() => (box.hidden = true), 150));
  $(".search", header).addEventListener("submit", e => {
    if (document.body.dataset.page === "inicio") {
      e.preventDefault();
      document.dispatchEvent(new CustomEvent("petsearch", { detail: input.value.trim() }));
      box.hidden = true;
      $("#mascotas").scrollIntoView({ behavior: "smooth" });
    }
  });
}

/* Búsqueda de texto libre sobre la base de datos de adopción */
function quitarAcentos(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
function buscarMascotas(q) {
  const palabras = quitarAcentos(q).split(/\s+/).filter(Boolean);
  return PetDB.adopcion().filter(m => {
    const etapa = { cachorro: "cachorro cachorra gatito bebe", adulto: "adulto adulta", senior: "senior viejo vieja mayor abuelo abuelita" }[etapaDe(m.edad)];
    const tam = { pequeno: "pequeno chico chiquito", mediano: "mediano", grande: "grande" }[m.tamano];
    const texto = quitarAcentos([m.nombre, m.especie, m.especie === "gato" ? "gata michi" : "perra perrito", m.raza, m.sexo,
      m.rasgos.join(" "), edadAdopcion(m.edad), etapa, tam, m.historia].join(" "));
    return palabras.every(p => texto.includes(p));
  });
}

/* ---------- Pie de página ---------- */
function renderFooter() {
  const f = document.createElement("footer");
  f.className = "site-footer";
  f.innerHTML = `
    <div class="container footer-inner">
      <div>
        <a class="logo logo-light" href="index.html"><span class="logo-paw">${ICON.paw}</span> Pet Lovers</a>
        <p class="tagline">Adopta, cuida y cambia una vida</p>
      </div>
      <p class="footer-quote">No compres amor, adóptalo.</p>
      <div class="footer-meta">
        <p>CECyTE 29 · Tocatlán · M4S1 Aplicaciones web</p>
        <button type="button" class="link-btn" id="reset-db">${ICON.refresh} Reiniciar datos de prueba</button>
      </div>
    </div>`;
  document.body.append(f);
  $("#reset-db").addEventListener("click", () => {
    if (confirm("¿Volver a los datos de ejemplo? Se borrará lo que registraste.")) {
      PetDB.reset();
      location.reload();
    }
  });
}

/* ---------- Avisos (toast) ---------- */
function toast(msg, tipo = "ok") {
  let wrap = $(".toasts");
  if (!wrap) { wrap = document.createElement("div"); wrap.className = "toasts"; wrap.setAttribute("aria-live", "polite"); document.body.append(wrap); }
  const t = document.createElement("div");
  t.className = "toast toast-" + tipo;
  t.innerHTML = `<span class="toast-icon">${ICON.paw}</span><span>${msg}</span>`;
  wrap.append(t);
  setTimeout(() => t.classList.add("out"), 3200);
  setTimeout(() => t.remove(), 3700);
}

/* ---------- Lluvia de huellitas (celebración) ---------- */
function lluviaHuellitas(x, y) {
  const colores = ["#3D3A8C", "#F4A96A", "#1F6F6A", "#F2C4CE"];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("span");
    p.className = "paw-burst";
    p.innerHTML = ICON.paw;
    p.style.color = colores[i % colores.length];
    p.style.left = (x ?? innerWidth / 2) + "px";
    p.style.top = (y ?? innerHeight / 2) + "px";
    const ang = Math.random() * Math.PI * 2, dist = 80 + Math.random() * 160;
    p.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    p.style.setProperty("--dy", Math.sin(ang) * dist - 60 + "px");
    p.style.setProperty("--rot", (Math.random() * 360 - 180) + "deg");
    document.body.append(p);
    setTimeout(() => p.remove(), 1100);
  }
}

/* ---------- Ventana modal reutilizable ---------- */
function abrirModal(html, { clase = "" } = {}) {
  cerrarModal();
  const m = document.createElement("div");
  m.className = "modal-backdrop";
  m.innerHTML = `<div class="modal ${clase}" role="dialog" aria-modal="true">
      <button class="modal-close" aria-label="Cerrar">${ICON.x}</button>${html}</div>`;
  document.body.append(m);
  document.body.classList.add("no-scroll");
  requestAnimationFrame(() => m.classList.add("show"));
  m.addEventListener("click", e => { if (e.target === m || e.target.closest(".modal-close") || e.target.closest("[data-close]")) cerrarModal(); });
  const first = $("input, select, textarea, button:not(.modal-close)", m);
  if (first) first.focus();
  return $(".modal", m);
}
function cerrarModal() {
  const m = $(".modal-backdrop");
  if (!m) return;
  m.remove();
  document.body.classList.remove("no-scroll");
}
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarModal(); });

/* ---------- Animación al aparecer ---------- */
function activarReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => io.observe(el));
}

/* ---------- Arranque común ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader(document.body.dataset.page);
  renderFooter();
  setTimeout(activarReveal); // después de que cada página pinte su contenido
});
