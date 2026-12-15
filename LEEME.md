# Pet Lovers 🐾

Sitio web hecho con **HTML, CSS y JavaScript puro** (sin frameworks), a partir del documento
de diseño *PetLovers – Mejoras* (CECyTE 29 · Tocatlán · M4S1 Aplicaciones web).

## Cómo abrirlo
Doble clic en `index.html` y listo. También funciona con la extensión *Live Server* de VS Code.
Las fuentes (Fredoka y Nunito) se cargan de Google Fonts, así que con internet se ven igual que en el diseño.

## Páginas
| Archivo | Pantalla del diseño |
|---|---|
| `index.html` | Inicio: banner, formulario de adopción, filtros, mascotas disponibles, "Cuida a tu mascota" |
| `registro.html` | Registra a tu mascota |
| `carnet.html` | Carnet de citas y vacunas |
| `dietas.html` | Dietas según su etapa de vida (Perros / Gatos) |
| `cuidados.html` | Tips de cuidados |
| `historias.html` | Historias de adopción (extra, con el mismo estilo) |

## Base de datos de prueba
Está en `js/db.js`:
- **SEED**: los datos iniciales (9 mascotas en adopción, la perrita Canela con sus vacunas y citas).
- **CONTENIDO**: dietas, alimentos prohibidos, tips del día e historias.
- **PetDB**: una mini "API" que guarda todo en `localStorage` del navegador
  (mascotas registradas, vacunas, citas, favoritos y solicitudes de adopción).

Las fechas de Canela se calculan respecto al día de hoy, así siempre se ven los tres estados:
*Aplicada*, *Toca pronto* y *Atrasada*.

Para volver a los datos de ejemplo usa el botón **"Reiniciar datos de prueba"** del pie de página.

## Detalles interactivos
- Buscador con sugerencias en vivo ("gato", "cachorro", "labrador", "pequeño"...).
- Filtros con contador, favoritos con corazón y lluvia de huellitas 🐾.
- "Ver más" abre la ficha; "Adoptar" llena el mensaje del formulario.
- Validación del formulario de adopción.
- Registro con foto (se recorta y guarda), vista previa de edad y etapa; crea el carnet automáticamente.
- Carnet: agregar vacunas (calcula la siguiente dosis), agendar/cancelar citas, varias mascotas, imprimir a PDF.
- Dietas: cambio Perros/Gatos, resalta la etapa de tu mascota, explica por qué cada alimento es peligroso,
  contador de agua del día.
- Cuidados: tip del día que cambia, hábitos diarios para marcar.
- Diseño responsivo (computadora, tablet y celular) con menú hamburguesa.

## Estructura
```
index.html  registro.html  carnet.html  dietas.html  cuidados.html  historias.html
css/styles.css     ← paleta, tipografía y todos los estilos
js/db.js           ← base de datos de prueba
js/app.js          ← encabezado, pie, íconos, avisos, ventanas y utilidades
js/inicio.js  js/registro.js  js/carnet.js  js/dietas.js  js/cuidados.js
```
