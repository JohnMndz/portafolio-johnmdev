# Decisiones

## 2026-12-10 — Fondo "Lienzo vivo" en lugar del render 3D en vídeo

- **Se retira el render 3D ligado al scroll** (`FondoSecuencia`, `static/secuencia/`,
  `scripts/secuencia/`): el nudo quedaba detrás del diagrama de la portada y competía con
  él, se leía como render abstracto genérico y costaba ~4,4 MB (escritorio) / 3,1 MB
  (móvil) de vídeo más ~330 líneas de lógica de búsqueda de fotogramas. Si hiciera falta
  recuperarlo, está en el historial de git (commit `6a01008`).
- **El fondo pasa a ser un lienzo**: aurora de cuatro manchas de color que derivan con
  `transform` y se desplazan con el scroll (`animation-timeline`), retícula de puntos (la
  clase `.reticula`, parametrizada con `--reticula-paso`/`--reticula-color`), luz del
  cursor y grano. Sin vídeo ni JS de scroll; el scroll completo se midió a 58–60 fps.
- **El flujo de la portada recorre la página** (`layout/CableFlujo`, dentro de `<main>`):
  un cable entra al diagrama, sale por su puerto derecho, cruza bajo la portada y baja por
  el margen izquierdo conectando cada rótulo de sección (`[data-nodo]`) hasta la tarjeta
  de contacto, con pulsos SMIL. Se mide con `offsetLeft/Top` para que no influyan los
  `transform` de revelados ni la inclinación del diagrama. El cable de entrada solo se
  dibuja desde `lg`: en móvil cruzaría el texto.
- **El cable no atraviesa bandas a sangre** (`[data-tunel]`, las marquesinas de Stack). En
  escritorio se corta en dos portales (antes y después de la banda) y el pulso se
  teletransporta entre ellos: el `M` del trazado no suma largo en `animateMotion`. Ambos
  portales destellan en el salto: su `animate` usa el mismo `dur` y una fase calculada con
  el largo exacto del trazado hasta el portal. En móvil
  se curva fuera del borde izquierdo y vuelve; en escritorio esa curva cruzaba ~500 px de
  vacío y se veía tosca.
- **Horizonte al pie de la portada**: arco más ancho que el viewport, sin máscaras, con
  rellenos que llegan a transparente antes de cualquier borde (evita cortes rectos).
- **Ritmo entre secciones con `.banda`** (prop `banda` de `Seccion`) en 02, 04 y 06,
  en vez de separadores o tarjetas extra.

## 2026-12-10 — Contenido desde las fichas de Obsidian

- La fuente del contenido son las fichas de proyecto del vault personal; aquí solo entra su
  "Versión portafolio". Los proyectos de Agripac no nombran clientes, repos ni sistemas
  internos (el retailer del proyecto ASN queda anónimo).
- Experiencia (empleo) y Proyectos (personales) van en secciones separadas. El portal de
  proveedores se presenta solo como su frontend, **sin el nombre del producto ni enlaces**
  al demo o al repo, por decisión del autor.
- Automatizaciones muestra 4 flujos: se retiraron "Triage de correo y gateway de alertas" y
  "Bot DevOps: de Google Chat a PR" (también sus exports en `static/flujos/`, para que no
  queden servidos públicamente).
- Se quitaron "Aplicación Logística de Courier" y "Backoffice de E-commerce": no tienen
  ficha y restaban peso a los proyectos nuevos.

## 2026-12-10 — Rendimiento del fondo y de los canvases

- _(Reemplazado: el vídeo del fondo se retiró, ver la entrada "Lienzo vivo".)_
- **Vídeo del fondo a 900p, CRF 27, fotograma clave cada 8** (antes 1080p, CRF 23, cada
  4): 11,1 → 4,4 MB en escritorio y 7,5 → 3,1 MB en móvil, sin diferencia visible en los
  anillos al compararlo fotograma a fotograma. Se re-codificó desde el MP4 anterior; si
  se regenera la escena, usar la receta de `scripts/secuencia/README.md` desde los PNG.
  Los archivos cambian de nombre (`*-900.mp4`) por la caché de 30 días de nginx.
- **La descarga completa del vídeo espera a `load` + `requestIdleCallback`**. El
  streaming nativo sigue arrancando al instante, así que el fondo anima igual.
- **Svelte Flow se carga bajo demanda**: `CanvasFlujo` monta las miniaturas solo cerca
  del viewport e importa `LienzoN8n` con `import()`. El chunk de la página bajó de
  232 KB a 90 KB y @xyflow/svelte (~160 KB) solo se descarga al llegar a Automatizaciones.
