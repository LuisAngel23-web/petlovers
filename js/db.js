/* =========================================================
   Pet Lovers · Base de datos de prueba
   ---------------------------------------------------------
   - "SEED" son los datos iniciales (como si vinieran de un servidor).
   - PetDB guarda todo en localStorage, así lo que registres
     (mascotas, vacunas, citas, favoritos, solicitudes) se queda
     guardado aunque recargues la página.
   - Para volver a los datos de ejemplo: PetDB.reset() en la consola
     o el botón "Reiniciar datos" del pie de página.
   ========================================================= */

(function () {
  const KEY = "petlovers_db_v1";

  // Fechas relativas a "hoy" para que el carnet siempre muestre
  // ejemplos de vacunas Aplicadas, que Tocan pronto y Atrasadas.
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  function iso(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function dias(n) {
    const d = new Date(hoy);
    d.setDate(d.getDate() + n);
    return iso(d);
  }
  function anios(n) {
    const d = new Date(hoy);
    d.setFullYear(d.getFullYear() - n);
    return iso(d);
  }

  const SEED = {
    /* ---------- Mascotas en adopción ---------- */
    adopcion: [
      { id: "luna",   nombre: "Luna",   especie: "gato",  sexo: "Hembra", edad: 1,  tamano: "pequeno", raza: "Mestiza atigrada", rasgos: ["Vacunada", "Cariñosa"],     color: "durazno", emoji: "🐱",
        historia: "La encontraron bajo un coche en plena lluvia. Hoy ronronea en cuanto alguien se sienta cerca y le encanta dormir al sol." },
      { id: "max",    nombre: "Max",    especie: "perro", sexo: "Macho",  edad: 2,  tamano: "mediano", raza: "Mestizo",          rasgos: ["Vacunado", "Amigable"],     color: "niebla",  emoji: "🐶",
        historia: "Se lleva bien con niños y con otros perros. Aprende rápido: ya sabe sentarse y dar la pata." },
      { id: "boster", nombre: "Boster", especie: "perro", sexo: "Macho",  edad: 1,  tamano: "pequeno", raza: "Chihuahua mix",    rasgos: ["Esterilizado", "Juguetón"], color: "rosa",    emoji: "🐕",
        historia: "Pequeño pero con energía de perro grande. Su juguete favorito es una pelota que hace ruido." },
      { id: "nube",   nombre: "Nube",   especie: "gato",  sexo: "Hembra", edad: 9,  tamano: "mediano", raza: "Angora",           rasgos: ["Tranquila", "Esterilizada"], color: "niebla", emoji: "🐈",
        historia: "Una abuelita elegante que busca un sofá y una persona paciente. Ideal para departamento." },
      { id: "rocky",  nombre: "Rocky",  especie: "perro", sexo: "Macho",  edad: 5,  tamano: "grande",  raza: "Labrador",         rasgos: ["Vacunado", "Protector"],    color: "durazno", emoji: "🦮",
        historia: "Fue perro de compañía de un señor que ya no pudo cuidarlo. Es leal, tranquilo y adora nadar." },
      { id: "mango",  nombre: "Mango",  especie: "gato",  sexo: "Macho",  edad: 0.5,tamano: "pequeno", raza: "Naranja común",    rasgos: ["Desparasitado", "Curioso"], color: "durazno", emoji: "🐈",
        historia: "Un cachorro naranja que lo investiga todo. Necesita una casa con ventanas protegidas." },
      { id: "kira",   nombre: "Kira",   especie: "perro", sexo: "Hembra", edad: 0.4,tamano: "mediano", raza: "Pastor mestiza",   rasgos: ["Vacunada", "Dulce"],        color: "rosa",    emoji: "🐕",
        historia: "Nació en el refugio junto a sus 5 hermanos. Es la más tranquila de la camada y busca familia." },
      { id: "toby",   nombre: "Toby",   especie: "perro", sexo: "Macho",  edad: 10, tamano: "pequeno", raza: "Poodle",           rasgos: ["Esterilizado", "Tranquilo"], color: "niebla", emoji: "🐩",
        historia: "Un caballero de 10 años que solo pide paseos cortos y muchas caricias." },
      { id: "misha",  nombre: "Misha",  especie: "gato",  sexo: "Hembra", edad: 3,  tamano: "mediano", raza: "Siamés mestiza",   rasgos: ["Vacunada", "Habladora"],    color: "rosa",    emoji: "🐱",
        historia: "Te contará todo su día con maullidos. Muy cariñosa una vez que entra en confianza." }
    ],

    /* ---------- Mascotas registradas (carnet) ---------- */
    mascotas: [
      { id: "canela", nombre: "Canela", especie: "perro", raza: "Chihuahua", nacimiento: anios(3), peso: 3.2,
        sexo: "Hembra", esterilizado: true, adoptado: true, foto: "", ejemplo: true }
    ],

    vacunas: [
      { id: "v1", mascotaId: "canela", nombre: "Múltiple (moquillo, parvovirus...)", fecha: dias(-277), siguiente: dias(88) },
      { id: "v2", mascotaId: "canela", nombre: "Rabia",                              fecha: dias(-277), siguiente: dias(88) },
      { id: "v3", mascotaId: "canela", nombre: "Desparasitación interna",            fecha: dias(-86),  siguiente: dias(6) },
      { id: "v4", mascotaId: "canela", nombre: "Desparasitación externa",            fecha: dias(-136), siguiente: dias(-44) }
    ],

    citas: [
      { id: "c1", mascotaId: "canela", motivo: "Desparasitación",      fecha: dias(6),  hora: "10:00", lugar: "Clínica veterinaria" },
      { id: "c2", mascotaId: "canela", motivo: "Baño y corte de uñas", fecha: dias(31), hora: "16:30", lugar: "Estética canina" }
    ],

    favoritos: [],
    solicitudes: [],
    mascotaActiva: "canela"
  };

  /* ---------- Contenido fijo (no se guarda, solo se lee) ---------- */
  const CONTENIDO = {
    dietas: {
      perro: [
        { etapa: "cachorro", rango: "0 a 1 año", titulo: "Cachorro", color: "rosa",
          puntos: ["Croquetas para cachorro: más proteína para crecer.", "De 3 a 4 comidas pequeñas al día.", "Cambia de alimento poco a poco, en una semana."] },
        { etapa: "adulto", rango: "1 a 7 años", titulo: "Adulto", color: "durazno",
          puntos: ["2 comidas al día, en horarios fijos.", "La porción depende de su peso: revisa el empaque.", "Premios: no más del 10 % de lo que come al día."] },
        { etapa: "senior", rango: "8 años o más", titulo: "Adulto mayor", color: "indigo",
          puntos: ["Alimento senior: menos calorías y más fibra.", "Croquetas pequeñas o remojadas si le cuesta masticar.", "Revisión con el veterinario cada 6 meses."] }
      ],
      gato: [
        { etapa: "cachorro", rango: "0 a 1 año", titulo: "Gatito", color: "rosa",
          puntos: ["Alimento para gatito, rico en proteína y grasa.", "De 3 a 4 tomas pequeñas al día.", "Combina croqueta con algo de comida húmeda."] },
        { etapa: "adulto", rango: "1 a 7 años", titulo: "Adulto", color: "durazno",
          puntos: ["Varias porciones pequeñas: los gatos comen poco y seguido.", "Comida húmeda ayuda a que tome más agua.", "Si está esterilizado, elige alimento \"light\"."] },
        { etapa: "senior", rango: "8 años o más", titulo: "Adulto mayor", color: "indigo",
          puntos: ["Alimento senior que cuide sus riñones.", "Vigila si deja de comer: en gatos es urgente.", "Revisión con el veterinario cada 6 meses."] }
      ]
    },

    prohibidos: {
      perro: [
        { n: "Chocolate", p: "Tiene teobromina: provoca vómito, temblores y problemas del corazón." },
        { n: "Uvas y pasas", p: "Pueden dañar sus riñones, incluso en poca cantidad." },
        { n: "Cebolla y ajo", p: "Destruyen sus glóbulos rojos y causan anemia." },
        { n: "Huesos cocidos", p: "Se astillan y pueden perforar su estómago o intestino." },
        { n: "Aguacate", p: "La persina y el hueso pueden causar vómito u obstrucción." },
        { n: "Dulces con xilitol", p: "Baja de golpe su azúcar y puede dañar el hígado." },
        { n: "Café y alcohol", p: "Alteran su sistema nervioso; pueden ser mortales." }
      ],
      gato: [
        { n: "Chocolate", p: "Tóxico para su corazón y sistema nervioso." },
        { n: "Cebolla y ajo", p: "Causan anemia, aunque sea en polvo o en caldos." },
        { n: "Leche de vaca", p: "La mayoría de los gatos adultos no la digieren: diarrea." },
        { n: "Atún en exceso", p: "Solo atún no le da todos los nutrientes y puede enfermarlo." },
        { n: "Uvas y pasas", p: "Pueden causar daño en los riñones." },
        { n: "Huesos cocidos", p: "Se astillan y lastiman su boca e intestino." },
        { n: "Café y alcohol", p: "Muy tóxicos incluso en cantidades pequeñas." }
      ]
    },

    tipsDelDia: [
      "Un paseo de 20 minutos baja su estrés y evita que muerda cosas en casa.",
      "Revisa sus orejas cada semana: si huelen mal o tienen cera oscura, ve al veterinario.",
      "Los gatos prefieren el agua lejos de su comida. ¡Prueba moverle el bebedero!",
      "Una placa con tu teléfono es la forma más rápida de que vuelva a casa si se pierde.",
      "Cepilla sus dientes 2 o 3 veces por semana con pasta especial para mascotas.",
      "Esconder croquetas en una caja de cartón es un juego barato que lo mantiene activo.",
      "Corta sus uñas cuando escuches que suenan al caminar sobre el piso.",
      "En días de calor, pasea muy temprano o en la noche: el pavimento le quema las patitas."
    ],

    historias: [
      { nombre: "Chispa", familia: "Familia Ramírez", especie: "perro", emoji: "🐕", color: "durazno",
        texto: "Llegó con miedo a todo. Hoy duerme a los pies de la cama y recibe a los niños cuando vuelven de la escuela.", desde: "Marzo 2025" },
      { nombre: "Michi", familia: "Andrea, estudiante", especie: "gato", emoji: "🐈", color: "rosa",
        texto: "Pensé que no tenía espacio para un gato. Michi me demostró que solo necesitaba una ventana y mucho cariño.", desde: "Julio 2025" },
      { nombre: "Coco", familia: "Don Pedro", especie: "perro", emoji: "🦮", color: "niebla",
        texto: "Coco tenía 9 años y nadie lo quería por viejo. Ahora salimos a caminar juntos todas las mañanas.", desde: "Enero 2026" },
      { nombre: "Pelusa y Bigotes", familia: "Familia Hernández", especie: "gato", emoji: "🐱", color: "durazno",
        texto: "Íbamos por una gatita y regresamos con dos hermanos. ¡No pudimos separarlos!", desde: "Mayo 2026" }
    ]
  };

  /* ---------- Capa de acceso (mini "API") ---------- */
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* datos corruptos: se reinicia */ }
    const fresh = JSON.parse(JSON.stringify(SEED));
    localStorage.setItem(KEY, JSON.stringify(fresh));
    return fresh;
  }
  let db = load();
  function save() { localStorage.setItem(KEY, JSON.stringify(db)); }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  window.PetDB = {
    contenido: CONTENIDO,
    hoy: hoy,

    reset() { localStorage.removeItem(KEY); db = load(); },

    /* Adopción */
    adopcion() { return db.adopcion.slice(); },
    mascotaAdopcion(id) { return db.adopcion.find(m => m.id === id); },

    /* Favoritos */
    favoritos() { return db.favoritos.slice(); },
    esFavorito(id) { return db.favoritos.includes(id); },
    toggleFavorito(id) {
      const i = db.favoritos.indexOf(id);
      if (i === -1) db.favoritos.push(id); else db.favoritos.splice(i, 1);
      save();
      return i === -1;
    },

    /* Solicitudes de adopción */
    agregarSolicitud(s) {
      const nueva = Object.assign({ id: uid("s"), fecha: new Date().toISOString() }, s);
      db.solicitudes.push(nueva); save(); return nueva;
    },
    solicitudes() { return db.solicitudes.slice(); },

    /* Mascotas registradas */
    mascotas() { return db.mascotas.slice(); },
    mascota(id) { return db.mascotas.find(m => m.id === id); },
    activa() { return this.mascota(db.mascotaActiva) || db.mascotas[0]; },
    setActiva(id) { db.mascotaActiva = id; save(); },
    agregarMascota(m) {
      const nueva = Object.assign({ id: uid("m") }, m);
      db.mascotas.push(nueva); db.mascotaActiva = nueva.id; save(); return nueva;
    },
    eliminarMascota(id) {
      db.mascotas = db.mascotas.filter(m => m.id !== id);
      db.vacunas = db.vacunas.filter(v => v.mascotaId !== id);
      db.citas = db.citas.filter(c => c.mascotaId !== id);
      if (db.mascotaActiva === id) db.mascotaActiva = db.mascotas[0] ? db.mascotas[0].id : null;
      save();
    },

    /* Vacunas */
    vacunas(mascotaId) { return db.vacunas.filter(v => v.mascotaId === mascotaId); },
    agregarVacuna(v) { const n = Object.assign({ id: uid("v") }, v); db.vacunas.push(n); save(); return n; },
    eliminarVacuna(id) { db.vacunas = db.vacunas.filter(v => v.id !== id); save(); },

    /* Citas */
    citas(mascotaId) {
      return db.citas.filter(c => c.mascotaId === mascotaId)
        .sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
    },
    agregarCita(c) { const n = Object.assign({ id: uid("c") }, c); db.citas.push(n); save(); return n; },
    eliminarCita(id) { db.citas = db.citas.filter(c => c.id !== id); save(); }
  };
})();
