/* Pet Lovers · Dietas por especie y etapa */

document.addEventListener("DOMContentLoaded", () => {
  $$("[data-icon]").forEach(el => (el.innerHTML = ICON[el.dataset.icon]));
  const C = PetDB.contenido;

  // Si tu mascota del carnet existe, resaltamos su etapa
  const mia = PetDB.activa();
  const params = new URLSearchParams(location.search);
  let especie = params.get("especie") || (mia ? mia.especie : "perro");
  const etapaMia = mia && mia.nacimiento ? etapaDe(edadAnios(mia.nacimiento)) : null;

  function render() {
    $$(".toggle button").forEach(b => {
      const on = b.dataset.especie === especie;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on);
    });

    $("#etapas").innerHTML = C.dietas[especie].map(e => {
      const destacar = mia && mia.especie === especie && etapaMia === e.etapa;
      return `<article class="card etapa ${destacar ? "destacada" : ""}">
        <header class="etapa-head eh-${e.color}">
          <small>${e.rango}${destacar ? ` · Aquí está ${esc(mia.nombre)} 🐾` : ""}</small>
          <h3>${e.titulo}</h3>
        </header>
        <ul>${e.puntos.map(p => `<li>${p}</li>`).join("")}</ul>
      </article>`;
    }).join("");

    $("#alimentos").innerHTML = C.prohibidos[especie].map((a, i) =>
      `<button class="alimento" type="button" style="animation-delay:${i * 40}ms">${a.n}<span class="tip" role="tooltip">${a.p}</span></button>`).join("");
  }

  $(".toggle").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    especie = b.dataset.especie; render();
  });

  /* Contador de agua del día (se reinicia cada día) */
  const KEY = "petlovers_agua_" + PetDB.hoy.toDateString();
  const META = 3;
  function renderAgua() {
    const n = Number(localStorage.getItem(KEY) || 0);
    $("#gotas").innerHTML = Array.from({ length: META }, (_, i) => `<span class="${i < n ? "llena" : ""}"></span>`).join("");
    $("#gotas-txt").textContent = n >= META ? "¡Bien hidratado hoy! 💧" : `Hoy cambiaste el agua ${n} de ${META} veces`;
  }
  $("#vaso").addEventListener("click", e => {
    const n = Math.min(META, Number(localStorage.getItem(KEY) || 0) + 1);
    localStorage.setItem(KEY, n);
    if (n === META) lluviaHuellitas(e.clientX, e.clientY);
    renderAgua();
  });

  render();
  renderAgua();
});
