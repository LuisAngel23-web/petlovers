/* Pet Lovers · Tips de cuidados */

document.addEventListener("DOMContentLoaded", () => {
  $$("[data-icon]").forEach(el => (el.innerHTML = ICON[el.dataset.icon]));

  // Tip del día: cambia cada día; el botón muestra otro al azar
  const tips = PetDB.contenido.tipsDelDia;
  const diaDelAnio = Math.floor((PetDB.hoy - new Date(PetDB.hoy.getFullYear(), 0, 0)) / 86400000);
  let i = diaDelAnio % tips.length;
  const p = $("#tip-texto");
  p.textContent = tips[i];
  $("#otro-tip").addEventListener("click", () => {
    p.style.opacity = 0;
    setTimeout(() => { i = (i + 1 + Math.floor(Math.random() * (tips.length - 1))) % tips.length; p.textContent = tips[i]; p.style.opacity = 1; }, 220);
  });

  // Hábitos del día (se guardan por fecha)
  const KEY = "petlovers_habitos_" + PetDB.hoy.toDateString();
  const hechos = JSON.parse(localStorage.getItem(KEY) || "{}");
  $$("[data-habito]").forEach(cb => {
    cb.checked = !!hechos[cb.dataset.habito];
    cb.addEventListener("change", e => {
      hechos[cb.dataset.habito] = cb.checked;
      localStorage.setItem(KEY, JSON.stringify(hechos));
      const total = Object.values(hechos).filter(Boolean).length;
      if (cb.checked) {
        if (total === 4) { lluviaHuellitas(e.target.getBoundingClientRect().left, e.target.getBoundingClientRect().top); toast("¡Día perfecto de cuidados! 🏆"); }
        else toast(`¡Muy bien! ${total} de 4 hábitos hoy 🐾`);
      }
    });
  });

  // Si ya tiene mascota registrada, personalizamos la invitación
  const m = PetDB.activa();
  if (m) {
    const pend = PetDB.vacunas(m.id).map(estadoVacuna).filter(e => e.clase === "atrasada" || e.clase === "pendiente").length;
    $("#cta-texto").textContent = pend
      ? `${m.nombre} tiene ${pend} vacuna${pend > 1 ? "s" : ""} o tratamiento${pend > 1 ? "s" : ""} pendiente${pend > 1 ? "s" : ""}. ¡Revísalo!`
      : `El carnet de ${m.nombre} está al día. Anota sus vacunas y citas para no olvidar ningún cuidado.`;
  }
});
