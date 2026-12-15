/* Pet Lovers · Carnet de citas y vacunas */

const SUGERIDAS = {
  perro: ["Múltiple (moquillo, parvovirus...)", "Rabia", "Desparasitación interna", "Desparasitación externa", "Bordetella (tos de perrera)"],
  gato: ["Triple felina", "Rabia", "Leucemia felina", "Desparasitación interna", "Desparasitación externa"]
};
// Cada cuánto se repite cada tratamiento (en meses), para calcular "Siguiente"
function mesesRepeticion(nombre) {
  const n = quitarAcentos(nombre);
  if (n.includes("desparasitacion")) return 3;
  return 12;
}
function sumarMeses(iso, meses) {
  const d = parseFecha(iso);
  d.setMonth(d.getMonth() + meses);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function hoyISO() {
  const d = PetDB.hoy;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

document.addEventListener("DOMContentLoaded", () => {
  $$("[data-icon]").forEach(el => (el.innerHTML = ICON[el.dataset.icon]));

  const params = new URLSearchParams(location.search);
  if (params.get("id") && PetDB.mascota(params.get("id"))) PetDB.setActiva(params.get("id"));

  function render() {
    const m = PetDB.activa();
    const sel = $("#selector");
    const todas = PetDB.mascotas();

    if (!m) {
      sel.innerHTML = "";
      $("#perfil").innerHTML = `<div><h2>Aún no tienes mascotas registradas</h2><p>Registra a tu mascota para crear su carnet.</p></div>
        <a class="btn btn-durazno" href="registro.html" style="margin-left:auto">Registrar mascota</a>`;
      $("#tabla-vacunas").innerHTML = "";
      $("#lista-citas").innerHTML = "";
      return;
    }

    sel.innerHTML = todas.length > 1
      ? todas.map(p => `<button class="${p.id === m.id ? "on" : ""}" data-pet="${p.id}">${p.especie === "gato" ? "🐱" : "🐶"} ${esc(p.nombre)}</button>`).join("")
      : "";

    const vacunas = PetDB.vacunas(m.id).sort((a, b) => (a.siguiente || "9").localeCompare(b.siguiente || "9"));
    const estados = vacunas.map(estadoVacuna);
    const atrasadas = estados.filter(e => e.clase === "atrasada" || e.clase === "pendiente").length;
    const pronto = estados.filter(e => e.clase === "pronto").length;

    const especieTxt = m.especie === "gato" ? (m.sexo === "Hembra" ? "Gatita" : "Gatito") : (m.sexo === "Hembra" ? "Perrita" : "Perrito");
    const ester = m.esterilizado ? (m.sexo === "Hembra" ? "Esterilizada" : "Esterilizado") : null;
    const detalles = [especieTxt, m.raza, ester, m.adoptado ? (m.sexo === "Hembra" ? "Adoptada 💜" : "Adoptado 💜") : null, m.ejemplo ? "Ejemplo" : null].filter(Boolean);

    $("#perfil").innerHTML = `
      <div class="perfil-foto" style="${m.foto ? `background-image:url('${m.foto}')` : ""}">${m.foto ? "" : (m.especie === "gato" ? "🐱" : "🐶")}</div>
      <div>
        <h2>${esc(m.nombre)}</h2>
        <p>${detalles.map(esc).join(" · ")}</p>
      </div>
      <div class="stats">
        <div class="stat"><small>EDAD</small><b>${edadTexto(m.nacimiento)}</b></div>
        <div class="stat"><small>PESO</small><b>${m.peso ? String(m.peso).replace(".", ".") + " kg" : "—"}</b></div>
        <div class="stat ${atrasadas ? "alerta" : ""}"><small>VACUNAS</small><b>${!vacunas.length ? "Sin datos" : atrasadas ? atrasadas + " pendiente" + (atrasadas > 1 ? "s" : "") : pronto ? "Casi al día" : "Al día"}</b></div>
      </div>`;

    $("#tabla-vacunas").innerHTML = vacunas.length
      ? vacunas.map((v, i) => {
          const e = estados[i];
          return `<tr style="animation-delay:${i * 50}ms">
            <td>${esc(v.nombre)}</td>
            <td>${fmtFecha(v.fecha)}</td>
            <td>${fmtFecha(v.siguiente)}</td>
            <td><span class="estado ${e.clase}" title="${v.siguiente ? describirPlazo(v.siguiente) : ""}">${e.txt}</span></td>
            <td><button class="row-del" data-delvac="${v.id}" aria-label="Eliminar ${esc(v.nombre)}">${ICON.x}</button></td>
          </tr>`;
        }).join("")
      : `<tr><td colspan="5" class="vacio">Todavía no hay registros. Usa “+ Agregar vacuna”.</td></tr>`;

    const citas = PetDB.citas(m.id).filter(c => diasHasta(c.fecha) >= 0);
    $("#lista-citas").innerHTML = citas.length
      ? citas.map((c, i) => {
          const f = parseFecha(c.fecha);
          return `<div class="cita" style="animation-delay:${i * 60}ms">
            <div class="cita-fecha"><small>${MESES[f.getMonth()]}</small><b>${f.getDate()}</b></div>
            <div>
              <b class="t">${esc(c.motivo)}</b>
              <span>${esc(c.hora)} · ${esc(c.lugar)}</span><br>
              <span class="cuenta">${describirPlazo(c.fecha)}</span>
            </div>
            <button class="row-del" data-delcita="${c.id}" aria-label="Cancelar cita">${ICON.x}</button>
          </div>`;
        }).join("")
      : `<p class="vacio">No hay citas próximas. ¡Agenda una!</p>`;
  }

  function describirPlazo(iso) {
    const d = diasHasta(iso);
    if (d === 0) return "¡Es hoy!";
    if (d === 1) return "Mañana";
    if (d > 0) return `En ${d} días`;
    return `Hace ${-d} días`;
  }

  /* ---- Agregar vacuna ---- */
  $("#btn-vacuna").addEventListener("click", () => {
    const m = PetDB.activa();
    if (!m) return toast("Primero registra a tu mascota 🐾");
    const modal = abrirModal(`
      <form class="modal-form" novalidate>
        <h2>Agregar vacuna a ${esc(m.nombre)}</h2>
        <div class="field">
          <label for="v-nombre">Vacuna o tratamiento</label>
          <input class="input" id="v-nombre" name="nombre" placeholder="Ej. Rabia" required>
        </div>
        <div class="sugerencias">${SUGERIDAS[m.especie].map(s => `<button type="button">${s}</button>`).join("")}</div>
        <div class="form-grid">
          <div class="field">
            <label for="v-fecha">Fecha en que se aplicó</label>
            <input class="input" id="v-fecha" name="fecha" type="date" value="${hoyISO()}" max="${hoyISO()}" required>
          </div>
          <div class="field">
            <label for="v-sig">Siguiente dosis</label>
            <input class="input" id="v-sig" name="siguiente" type="date">
          </div>
        </div>
        <div class="acciones">
          <button type="button" class="btn btn-outline-indigo" data-close>Cancelar</button>
          <button class="btn btn-verde">Guardar vacuna</button>
        </div>
      </form>`, { clase: "modal-sm" });
    const form = $("form", modal);
    const autoSiguiente = () => {
      if (form.fecha.value && form.nombre.value) form.siguiente.value = sumarMeses(form.fecha.value, mesesRepeticion(form.nombre.value));
    };
    $(".sugerencias", modal).addEventListener("click", e => {
      if (e.target.tagName !== "BUTTON") return;
      form.nombre.value = e.target.textContent; autoSiguiente();
    });
    form.nombre.addEventListener("change", autoSiguiente);
    form.fecha.addEventListener("change", autoSiguiente);
    autoSiguiente();
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!form.nombre.value.trim() || !form.fecha.value) {
        [form.nombre, form.fecha].forEach(i => i.classList.toggle("invalid", !i.value.trim()));
        return;
      }
      PetDB.agregarVacuna({ mascotaId: m.id, nombre: form.nombre.value.trim(), fecha: form.fecha.value, siguiente: form.siguiente.value || "" });
      cerrarModal();
      toast(`Vacuna guardada en el carnet de ${esc(m.nombre)} 💉`);
      render();
    });
  });

  /* ---- Agendar cita ---- */
  $("#btn-cita").addEventListener("click", () => {
    const m = PetDB.activa();
    if (!m) return toast("Primero registra a tu mascota 🐾");
    const modal = abrirModal(`
      <form class="modal-form" novalidate>
        <h2>Agendar cita para ${esc(m.nombre)}</h2>
        <div class="field">
          <label for="c-motivo">Motivo</label>
          <input class="input" id="c-motivo" name="motivo" placeholder="Ej. Revisión general" required>
        </div>
        <div class="sugerencias">${["Revisión general", "Vacunación", "Desparasitación", "Baño y corte de uñas", "Limpieza dental"].map(s => `<button type="button">${s}</button>`).join("")}</div>
        <div class="form-grid">
          <div class="field">
            <label for="c-fecha">Fecha</label>
            <input class="input" id="c-fecha" name="fecha" type="date" min="${hoyISO()}" required>
          </div>
          <div class="field">
            <label for="c-hora">Hora</label>
            <input class="input" id="c-hora" name="hora" type="time" value="10:00" required>
          </div>
        </div>
        <div class="field">
          <label for="c-lugar">Lugar</label>
          <select class="input" id="c-lugar" name="lugar">
            <option>Clínica veterinaria</option><option>Estética canina</option><option>Estética felina</option><option>Visita a domicilio</option>
          </select>
        </div>
        <div class="acciones">
          <button type="button" class="btn btn-outline-indigo" data-close>Cancelar</button>
          <button class="btn btn-verde">Agendar</button>
        </div>
      </form>`, { clase: "modal-sm" });
    const form = $("form", modal);
    $(".sugerencias", modal).addEventListener("click", e => { if (e.target.tagName === "BUTTON") form.motivo.value = e.target.textContent; });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const malos = [form.motivo, form.fecha, form.hora].filter(i => !i.value.trim());
      [form.motivo, form.fecha, form.hora].forEach(i => i.classList.toggle("invalid", malos.includes(i)));
      if (malos.length) return;
      PetDB.agregarCita({ mascotaId: m.id, motivo: form.motivo.value.trim(), fecha: form.fecha.value, hora: form.hora.value, lugar: form.lugar.value });
      cerrarModal();
      lluviaHuellitas();
      toast(`Cita agendada: ${esc(form.motivo.value)} el ${fmtFecha(form.fecha.value)} 📅`);
      render();
    });
  });

  /* ---- Eliminar, cambiar de mascota, imprimir ---- */
  document.addEventListener("click", e => {
    const dv = e.target.closest("[data-delvac]");
    if (dv && confirm("¿Eliminar este registro del carnet?")) { PetDB.eliminarVacuna(dv.dataset.delvac); render(); }
    const dc = e.target.closest("[data-delcita]");
    if (dc && confirm("¿Cancelar esta cita?")) { PetDB.eliminarCita(dc.dataset.delcita); render(); toast("Cita cancelada"); }
    const p = e.target.closest("[data-pet]");
    if (p) { PetDB.setActiva(p.dataset.pet); render(); }
  });
  $("#btn-pdf").addEventListener("click", () => {
    toast("Elige “Guardar como PDF” en la ventana de impresión 🖨️");
    setTimeout(() => window.print(), 400);
  });

  render();
});
