/* Pet Lovers · Registro de mascota (crea su carnet) */

const RAZAS = {
  perro: ["Mestizo", "Chihuahua", "Labrador", "Pastor alemán", "Poodle", "Schnauzer", "Pug", "Golden retriever", "Husky", "Beagle", "Xoloitzcuintle"],
  gato: ["Mestizo", "Siamés", "Persa", "Angora", "Maine coon", "Bengalí", "Esfinge", "Naranja común"]
};
const PLAN_INICIAL = {
  perro: ["Múltiple (moquillo, parvovirus...)", "Rabia", "Desparasitación interna", "Desparasitación externa"],
  gato: ["Triple felina", "Rabia", "Desparasitación interna", "Desparasitación externa"]
};

document.addEventListener("DOMContentLoaded", () => {
  $$("[data-icon]").forEach(el => (el.innerHTML = ICON[el.dataset.icon]));
  const form = $("#form-registro");
  const circle = $("#foto-circle");
  let foto = "";

  const hoy = PetDB.hoy;
  form.nacimiento.max = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;

  function llenarRazas() {
    $("#razas").innerHTML = RAZAS[form.especie.value].map(r => `<option value="${r}">`).join("");
  }

  // Vista previa: etapa de vida y dieta que le corresponde
  function preview() {
    const p = $("#preview");
    if (!form.nacimiento.value) { p.textContent = ""; return; }
    const etapa = etapaDe(edadAnios(form.nacimiento.value));
    const nombre = form.nombre.value.trim() || "Tu mascota";
    const txt = { cachorro: "cachorro", adulto: "adulto", senior: "adulto mayor" }[etapa];
    p.textContent = `${nombre} tiene ${edadTexto(form.nacimiento.value)}: etapa ${txt} 🍽️`;
  }

  // Foto: se reduce a 320 px para que quepa en la base de datos local
  $("#foto").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast("Ese archivo no es una imagen", "error");
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const s = 320, c = document.createElement("canvas");
        c.width = c.height = s;
        const lado = Math.min(img.width, img.height);
        c.getContext("2d").drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, s, s);
        foto = c.toDataURL("image/jpeg", 0.8);
        circle.style.backgroundImage = `url('${foto}')`;
        circle.classList.add("has-photo");
        toast("¡Qué bonita foto! 📸");
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  form.especie.addEventListener("change", llenarRazas);
  form.addEventListener("input", e => { e.target.classList && e.target.classList.remove("invalid"); preview(); });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const malos = [];
    if (!form.nombre.value.trim()) malos.push(form.nombre);
    if (!form.nacimiento.value || form.nacimiento.value > form.nacimiento.max) malos.push(form.nacimiento);
    const peso = parseFloat(form.peso.value);
    if (form.peso.value && (isNaN(peso) || peso <= 0)) malos.push(form.peso);
    malos.forEach(i => i.classList.add("invalid"));
    if (malos.length) { malos[0].focus(); toast("Revisa los campos marcados", "error"); return; }

    const nueva = PetDB.agregarMascota({
      nombre: form.nombre.value.trim(),
      especie: form.especie.value,
      raza: form.raza.value.trim() || "Mestizo",
      nacimiento: form.nacimiento.value,
      peso: form.peso.value ? Math.round(peso * 10) / 10 : null,
      sexo: form.sexo.value,
      esterilizado: form.esterilizado.checked,
      adoptado: form.adoptado.checked,
      foto
    });
    // Plan inicial: tratamientos básicos marcados como "Pendiente"
    PLAN_INICIAL[nueva.especie].forEach(n => PetDB.agregarVacuna({ mascotaId: nueva.id, nombre: n, fecha: "", siguiente: "" }));

    lluviaHuellitas();
    toast(`¡Carnet de ${esc(nueva.nombre)} creado! 🎉`);
    setTimeout(() => (location.href = "carnet.html?id=" + nueva.id), 900);
  });

  llenarRazas();
});
