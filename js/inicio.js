/* Pet Lovers · Inicio: catálogo, filtros, favoritos y solicitud de adopción */

document.addEventListener("DOMContentLoaded", () => {
  const grid = $("#pet-grid");
  const filtros = $(".filtros");
  let seleccionada = null;
  let textoBusqueda = new URLSearchParams(location.search).get("q") || "";

  // Íconos de "Cuida a tu mascota"
  $$("[data-icon]").forEach(el => (el.innerHTML = ICON[el.dataset.icon]));

  function valores(name) {
    return $$(`input[name="${name}"]:checked`, filtros).map(i => i.value);
  }

  function filtrar(lista, excepto) {
    const esp = excepto === "especie" ? [] : valores("especie");
    const tam = excepto === "tamano" ? [] : valores("tamano");
    const eta = excepto === "etapa" ? [] : valores("etapa");
    const fav = excepto === "favoritos" ? false : valores("favoritos").length > 0;
    return lista.filter(m =>
      (!esp.length || esp.includes(m.especie)) &&
      (!tam.length || tam.includes(m.tamano)) &&
      (!eta.length || eta.includes(etapaDe(m.edad))) &&
      (!fav || PetDB.esFavorito(m.id)));
  }

  function base() { return textoBusqueda ? buscarMascotas(textoBusqueda) : PetDB.adopcion(); }

  // Contadores junto a cada opción de filtro
  function actualizarConteos() {
    $$(".check", filtros).forEach(lbl => {
      const inp = $("input", lbl);
      const lista = filtrar(base(), inp.name);
      const n = lista.filter(m =>
        inp.name === "especie" ? m.especie === inp.value :
        inp.name === "tamano" ? m.tamano === inp.value :
        inp.name === "etapa" ? etapaDe(m.edad) === inp.value :
        PetDB.esFavorito(m.id)).length;
      $(".count", lbl).textContent = n;
    });
  }

  function tarjeta(m, i) {
    const fav = PetDB.esFavorito(m.id);
    const especieTxt = m.especie === "gato" ? (m.sexo === "Hembra" ? "Gata" : "Gato") : (m.sexo === "Hembra" ? "Perra" : "Perro");
    return `
      <article class="card pet-card ${seleccionada === m.id ? "selected" : ""}" data-id="${m.id}" tabindex="0"
        aria-label="${esc(m.nombre)}, ${especieTxt}, ${edadAdopcion(m.edad)}" style="animation-delay:${i * 50}ms">
        <button class="fav-btn ${fav ? "on" : ""}" data-fav="${m.id}" aria-label="${fav ? "Quitar de" : "Guardar en"} favoritos" aria-pressed="${fav}">
          ${fav ? ICON.heartFill : ICON.heart}</button>
        <div class="pet-photo tint-${m.color}">
          <span class="emoji">${m.emoji}</span>
          <span class="label">[Foto de ${esc(m.nombre)}]</span>
        </div>
        <h3>${esc(m.nombre)}</h3>
        <p class="meta">${especieTxt} · ${edadAdopcion(m.edad)}</p>
        <p class="rasgos">${m.rasgos.map(esc).join(" · ")}</p>
        <button class="btn btn-durazno btn-sm" data-ver="${m.id}">Ver más</button>
      </article>`;
  }

  function render() {
    const lista = filtrar(base());
    grid.innerHTML = lista.length
      ? lista.map(tarjeta).join("")
      : `<div class="empty"><div class="big">🐾</div><p>No encontramos mascotas con esos filtros.<br>¡Prueba con otros o <button class="link-btn" id="vaciar">limpia la búsqueda</button>!</p></div>`;
    const total = PetDB.adopcion().length;
    $("#resumen").textContent = textoBusqueda
      ? `${lista.length} resultado${lista.length === 1 ? "" : "s"} para “${textoBusqueda}”`
      : `${lista.length} de ${total} esperan un hogar`;
    actualizarConteos();
    $("#st-disp").textContent = total;
    $("#st-sol").textContent = PetDB.solicitudes().length;
    const v = $("#vaciar"); if (v) v.addEventListener("click", limpiar);
    actualizarHint();
  }

  function actualizarHint() {
    const m = seleccionada && PetDB.mascotaAdopcion(seleccionada);
    $("#hint").textContent = m ? `Elegiste a ${m.nombre} ${m.emoji}` : "Toca una tarjeta para elegir mascota 🐾";
    $("#act-fav").textContent = m && PetDB.esFavorito(m.id) ? "Quitar favorito" : "Guardar favorito";
  }

  function seleccionar(id) {
    seleccionada = id;
    $$(".pet-card", grid).forEach(c => c.classList.toggle("selected", c.dataset.id === id));
    actualizarHint();
  }

  function limpiar() {
    $$("input", filtros).forEach(i => (i.checked = false));
    textoBusqueda = "";
    const s = $(".search input"); if (s) s.value = "";
    history.replaceState(null, "", location.pathname + location.hash);
    render();
  }

  function toggleFav(id, ev) {
    const m = PetDB.mascotaAdopcion(id);
    const ahora = PetDB.toggleFavorito(id);
    toast(ahora ? `${m.nombre} se guardó en tus favoritos 💖` : `${m.nombre} salió de tus favoritos`);
    if (ahora && ev) lluviaHuellitas(ev.clientX, ev.clientY);
    render();
  }

  function adoptar(id) {
    const m = PetDB.mascotaAdopcion(id);
    const msg = $("#f-mensaje");
    msg.value = `¡Hola! Me gustaría adoptar a ${m.nombre}. `;
    cerrarModal();
    $("#formulario").scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => { msg.focus(); msg.setSelectionRange(msg.value.length, msg.value.length); }, 400);
  }

  async function compartir(id) {
    const m = PetDB.mascotaAdopcion(id);
    const url = location.href.split("#")[0].split("?")[0] + "?q=" + encodeURIComponent(m.nombre) + "#mascotas";
    const texto = `Conoce a ${m.nombre} ${m.emoji}, busca un hogar en Pet Lovers.`;
    if (navigator.share) {
      try { await navigator.share({ title: "Pet Lovers", text: texto, url }); } catch (e) { /* cancelado */ }
    } else {
      try { await navigator.clipboard.writeText(texto + " " + url); toast("Enlace copiado, ¡compártelo! 📋"); }
      catch (e) { toast(texto); }
    }
  }

  function verMas(id) {
    const m = PetDB.mascotaAdopcion(id);
    seleccionar(id);
    const fav = PetDB.esFavorito(id);
    const tam = { pequeno: "Pequeño", mediano: "Mediano", grande: "Grande" }[m.tamano];
    const modal = abrirModal(`
      <div class="pet-modal">
        <div class="pet-photo tint-${m.color}"><span class="emoji">${m.emoji}</span><span class="label">[Foto de ${esc(m.nombre)}]</span></div>
        <div>
          <h2>${esc(m.nombre)}</h2>
          <p class="meta">${esc(m.raza)} · ${m.sexo} · ${edadAdopcion(m.edad)}</p>
          <div class="chips">
            <span class="chip">${m.especie === "gato" ? "Gato" : "Perro"}</span>
            <span class="chip">${tam}</span>
            <span class="chip">${{ cachorro: "Cachorro", adulto: "Adulto", senior: "Senior" }[etapaDe(m.edad)]}</span>
            ${m.rasgos.map(r => `<span class="chip">${esc(r)}</span>`).join("")}
          </div>
          <p>${esc(m.historia)}</p>
          <div class="acciones">
            <button class="btn btn-durazno" data-m="adoptar">Adoptar a ${esc(m.nombre)}</button>
            <button class="btn btn-outline-verde" data-m="fav">${fav ? "Quitar favorito" : "Guardar favorito"}</button>
            <button class="btn btn-outline-indigo" data-m="share">${ICON.share} Compartir</button>
          </div>
        </div>
      </div>`);
    modal.addEventListener("click", e => {
      const a = e.target.closest("[data-m]"); if (!a) return;
      if (a.dataset.m === "adoptar") adoptar(id);
      if (a.dataset.m === "fav") { toggleFav(id, e); a.textContent = PetDB.esFavorito(id) ? "Quitar favorito" : "Guardar favorito"; }
      if (a.dataset.m === "share") compartir(id);
    });
  }

  /* ---- Eventos ---- */
  filtros.addEventListener("change", render);
  $("#limpiar").addEventListener("click", limpiar);

  grid.addEventListener("click", e => {
    const fav = e.target.closest("[data-fav]");
    if (fav) { e.stopPropagation(); toggleFav(fav.dataset.fav, e); return; }
    const ver = e.target.closest("[data-ver]");
    if (ver) { verMas(ver.dataset.ver); return; }
    const card = e.target.closest(".pet-card");
    if (card) seleccionar(card.dataset.id);
  });
  grid.addEventListener("keydown", e => {
    const card = e.target.closest(".pet-card");
    if (card && e.target === card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); verMas(card.dataset.id); }
  });

  function requiereSeleccion() {
    if (seleccionada) return true;
    toast("Primero toca la tarjeta de una mascota 🐾");
    grid.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 300 });
    return false;
  }
  $("#act-adoptar").addEventListener("click", () => requiereSeleccion() && adoptar(seleccionada));
  $("#act-fav").addEventListener("click", e => requiereSeleccion() && toggleFav(seleccionada, e));
  $("#act-share").addEventListener("click", () => requiereSeleccion() && compartir(seleccionada));

  document.addEventListener("petsearch", e => { textoBusqueda = e.detail; render(); });

  /* ---- Formulario de adopción ---- */
  const form = $("#form-adopcion");
  form.addEventListener("submit", e => {
    e.preventDefault();
    $$(".field-error", form).forEach(x => x.remove());
    $$(".input", form).forEach(x => x.classList.remove("invalid"));
    const datos = Object.fromEntries(new FormData(form));
    const errores = {};
    if (datos.nombre.trim().length < 3) errores.nombre = "Escribe tu nombre completo.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim())) errores.correo = "Revisa tu correo, parece incompleto.";
    if (datos.mensaje.trim().length < 10) errores.mensaje = "Cuéntanos un poco más (mínimo 10 letras).";
    Object.entries(errores).forEach(([k, msg]) => {
      const inp = form.elements[k];
      inp.classList.add("invalid");
      inp.insertAdjacentHTML("afterend", `<span class="field-error">${msg}</span>`);
    });
    if (Object.keys(errores).length) { form.elements[Object.keys(errores)[0]].focus(); return; }

    const m = seleccionada && PetDB.mascotaAdopcion(seleccionada);
    PetDB.agregarSolicitud({ nombre: datos.nombre.trim(), correo: datos.correo.trim(), mensaje: datos.mensaje.trim(), mascotaId: m ? m.id : null });
    const r = form.querySelector("button").getBoundingClientRect();
    lluviaHuellitas(r.left + r.width / 2, r.top);
    toast(`¡Gracias, ${esc(datos.nombre.trim().split(" ")[0])}! Recibimos tu solicitud${m ? " para " + esc(m.nombre) : ""}. Te escribiremos pronto.`);
    form.reset();
    render();
  });
  form.addEventListener("input", e => {
    e.target.classList.remove("invalid");
    const err = e.target.nextElementSibling;
    if (err && err.classList.contains("field-error")) err.remove();
  });
  // El área de mensaje crece mientras escribes
  $("#f-mensaje").addEventListener("input", e => { e.target.style.height = "auto"; e.target.style.height = e.target.scrollHeight + 4 + "px"; });

  render();
});
