# Infinity Limo Car · Spec de diseño v2 (respuesta al feedback del 27-nov)

Para: frontend (implementación directa). Fuente: `feedback.pdf`, `README.md` de esta carpeta, `PRODUCT.md`, `docs/design-system.md`, `app/globals.css`, código actual de home y `ServicePage`, render real del dev server (1440 y 390) e inspección de las 53 fotos de `public/images/photos/session/`.

Variante taste del proyecto: **design-taste-frontend**. El brandbook manda sobre los defaults de la skill (Urbanist + Manrope, Onyx/Gold/Ivory, Oxblood y Stone ≤ 1/3). Stack sin cambios: Next 16, CSS Modules, GSAP vía `useGSAP`. Sin dependencias nuevas.

Estado medido hoy (render real, `reducedMotion`): home 5.589 px a 1440 y **8.798 px a 390**; IAD 6.565 px a 390. Diez paneles redondeados sobre linen; en mobile el widget tapa el hero entero (la foto queda en ~150 px de cielo).

---

## 1. Concepto: «En el cordón, a horario»

Infinity no vende lujo genérico: vende que el auto **ya está ahí** cuando llegás, en un lugar concreto de Washington. La dirección de arte se arma con dos materiales que ningún template tiene: (1) la **fotografía documental en blanco y negro de su propia flota y sus choferes en lugares reales de DC** (Capitolio, Marine Corps War Memorial, Waldorf Astoria, Union Station), tratada como reportaje, con pie de foto que nombra el lugar; y (2) **una sola línea dorada, la línea de cordón** (curb line): el piso sobre el que apoya cada auto, el punto de encuentro. El dorado deja de ser decoración y pasa a significar «acá te esperamos»: aparece como línea bajo los autos, como el CTA y como el dato clave de cada sección, nunca más de una marca dorada por pantalla. La voz acompaña con datos de despacho en vez de adjetivos: dónde espera el chofer en cada aeropuerto, qué número de vuelo o matrícula mandar, que la oficina responde 24/7 en minutos.

Por qué no es Relier ni plantilla (comparación contra el esqueleto compartido de la agencia que se ve en este repo; no inspeccioné el sitio de Relier):
- Se elimina el «stack de paneles redondeados sobre linen». Las secciones son bandas a ancho completo que cambian de fondo (onyx, ivory, oxblood) y la foto hace de transición.
- La secuencia eyebrow + título + párrafo + grilla de tarjetas desaparece como sistema. Cada sección tiene una forma propia: índice tipográfico, escenario de flota, tabla de puntos de encuentro, cita grande.
- Prueba de intercambio: si cambiás el logo, las fotos con placas `ILC-xxx` frente al Capitolio, los puntos de encuentro DCA/IAD/BWI/FBO y la línea de cordón dejan de tener sentido para otro cliente.

Referencias de principio (no copiadas, sin URL inspeccionada en esta sesión): el pie de foto de reportaje (lugar + vehículo, en cuerpo chico, tabular) y el tablero de despacho (filas con datos alineados, sin cajas).

---

## 2. Sistema visual (tokens y reglas)

### 2.1 Color por rol

| Rol | Valor | Uso | Regla |
|---|---|---|---|
| `--bg-page` | **Ivory `#F3EEE4`** (antes linen) | fondo base de secciones claras | se retira linen como marco |
| `--surface-dark` | Onyx `#15120F` | hero, flota, footer | ≥ 40% del alto de la home |
| `--surface-accent` | Oxblood `#501C22` | banda de aeropuertos (home), banda de ocasiones | máx. 1 banda por página, ≤ 1/3 del alto |
| `--surface-quiet` (nuevo) | Stone `#9A9083` a 18% sobre ivory = `#E2DCD0` | arquetipo Quiet (Arlington) | texto onyx |
| `--accent-on-dark` | Gold `#EACE70` | CTA, línea de cordón, dato clave | 1 marca dorada por viewport |
| `--accent-on-light` | Gold deep `#8A6D1F` | línea de cordón y links sobre ivory | nunca gold claro sobre ivory |
| `--color-paper` | `#FBF9F4` | solo campos del widget en claro | no como fondo de sección |
| `--color-sand`, `--color-linen` | | **retirar** de secciones; sand queda para hover de filas | |

### 2.2 Tipografía por rol (Urbanist títulos, Manrope texto; fallback ya definido)

| Rol | Token | Desktop → mobile | Peso / tracking / largo |
|---|---|---|---|
| Display (hero home) | `--type-display` → `clamp(2.5rem, 1.4rem + 4.6vw, 5.5rem)` (88 → 40) | Urbanist 500, segunda línea 700; −3%; máx. 14ch por línea |
| H1 interno | `--type-h1` → `clamp(2.25rem, 1.5rem + 3vw, 4rem)` (64 → 36) | Urbanist 500; −3%; máx. 18ch |
| H2 sección | `--type-h2` → `clamp(2rem, 1.3rem + 2.4vw, 3.5rem)` (56 → 32) | Urbanist 500; −2%; máx. 20ch |
| Índice (filas de servicios) | `--type-index` (nuevo) `clamp(1.75rem, 1.2rem + 2vw, 3rem)` | Urbanist 400, la fila activa 600 |
| H3 | sin cambio (24 → 20) | |
| Lead | sin cambio | Manrope 400; máx. 52ch |
| Body | 16/1.6 | Manrope 400; máx. 64ch |
| Dato de despacho (nuevo) | `--type-dispatch` 0.9375rem | Manrope 600, `font-variant-numeric: tabular-nums`, sentence case |
| Pie de foto (nuevo) | `--type-caption` 13px | Manrope 500, tabular, color muted; formato `Lugar · Vehículo` |
| Eyebrow | 12px uppercase 0.14em | **máx. 2 por página**, solo en hero y en un bloque más |

Números grandes (13+, 5.0, 297, 24/7): Urbanist 500, `tabular-nums`, tamaño H1.

### 2.3 Espacio, grilla, forma

- `--section-pad-y: clamp(64px, 9vw, 144px)`; `--gutter: clamp(16px, 4vw, 56px)`; contenido `max-width: 1360px`; fotos de banda a ancho completo sin max-width.
- Grilla 12 columnas en ≥ 900 px; 4 columnas en mobile con gutter 16 px.
- Radios: secciones **0**; fotos **0** (documental); widget 16 px; campos 12 px; botones pill (se mantiene `Button`).
- `--curb-line: 1px solid currentColor` con color `--accent-on-dark`/`--accent-on-light` según fondo. Siempre horizontal, ancho de columna o ancho completo.

### 2.4 Tratamiento fotográfico

- Todo exterior se muestra en **blanco y negro**. Las fotos ya B/N van tal cual. Las de color (`corporate-chauffeurs-escalades`, `fleet-hub-chauffeurs-suv-fleet`, `groups-sprinter-*`, `minibus`, `motorcoach`, `stretch-limo-*`, interiores) se convierten **en archivo** (retoque de foto real, permitido por el criterio del README), no con `filter` en runtime. Mientras tanto, fallback CSS `.bw { filter: grayscale(1) contrast(1.06); }`.
- Interiores con LED azul/verde (`fleet-luxury-sprinter-interior`, `stretch-limo-*-interior*`): solo B/N y solo dentro de la página de flota o del arquetipo Occasion, nunca en la home.
- Sin tinte dorado sobre fotos, sin degradados dorados, sin viñeta. Scrim solo onyx para legibilidad.
- Pie de foto en toda foto de lugar reconocible. Lugares verificados visualmente: Capitolio (`…dc-landmark-0040`, `…-0611`, `…-0676`, `…dc-landmark-0136`), Marine Corps War Memorial, Arlington (`…fleet-0254`), Waldorf Astoria (`…s-class-tall-0018`). Lugares tomados solo del nombre de archivo (Union Station `…-0425`, Waldorf `…-0115`/`…-0612`): confirmar con AD antes de publicar el pie.
- No usar (sospecha IA o cliente inexistente): `hero-fleet-dc-dusk`, `airport-departures-chauffeur`, `wedding-capitol-sunset`, `testimonials-wedding-poster`, `videos/testimonials-wedding-arrival.mp4`. Agrego **`airport-iad-chauffeur.webp`** (mismo estilo que la de Departures, muestra pasajera): no usar hasta confirmar origen. `union-station-escalades.webp` (color saturado): confirmar origen antes de usar.

---

## 3. Home

### 3.1 Mapa (de 10 secciones a 6 + footer)

| # | Sección | Fondo | Reemplaza / fusiona |
|---|---|---|---|
| 1 | Hero con video + widget + franja de prueba | Onyx, ancho completo | Hero + Stats |
| 2 | Índice de servicios | Ivory | ServicesGrid |
| 3 | Flota en el cordón | Onyx | FleetOptions/FleetCarousel |
| 4 | Dónde te espera el chofer (aeropuertos) | Oxblood | AirportsCoverage (sin mapa) |
| 5 | Choferes y oficina, con reseñas | Ivory | Standard + Testimonials + Memberships |
| 6 | Cierre: foto a ancho completo + CTA | Foto B/N con scrim onyx | banda «Request a Quote» del footer |
| — | Footer | Onyx | credenciales y membresías en texto |

Se cortan de la home: **Itineraries** (pasa al cotizador, ver 3.8), **FAQ** (vive en servicios y aeropuertos, donde convierte), **mapa mundial** (pasa a `/areas`), **marquee de logos** (línea estática en sección 5 y footer). Stats con número inventado o sin confirmar (23+, 325+, 200+) no aparecen.

Transiciones: el borde entre secciones es un cambio de fondo limpio, sin radio ni gap. Entre 2 → 3 la línea de cordón de la última fila del índice continúa como piso del escenario de flota. Entre 4 → 5 una foto (ver 3.6) cruza el corte: ocupa los últimos 120 px del oxblood y los primeros del ivory (`margin-top: -120px` en el bloque de foto, z-index local).

Presupuesto de alto en 390 px (objetivo ≈ mitad de hoy):

| Sección | Alto máx. |
|---|---|
| 1 Hero | 844 |
| 2 Índice | 620 |
| 3 Flota | 640 |
| 4 Aeropuertos | 720 |
| 5 Choferes + reseñas | 760 |
| 6 Cierre | 420 |
| Footer | 520 |
| **Total** | **≈ 4.520 px** (hoy 8.798) |

### 3.2 Sección 1 · Hero (ver detalle en §4)

Propósito: identificar marca + lugar, empezar la cotización. Contiene: H1 (de `lib/seo/pages.ts`), una línea de lead, widget, franja de prueba: `13+ years in DC, Virginia & Maryland` · `5.0 Google · 297 reviews` (link al perfil) · `24/7 office, replies in minutes`. Se elimina el lema «Thoughtful · Precise · Personal» del hero (el feedback lo marca como patrón de plantilla).

### 3.3 Sección 2 · Índice de servicios (ivory)

Propósito: que se vean los servicios como lo que son, sin grilla de tarjetas.
- Desktop: grilla 12 col. Columnas 1–4: H2 «Where we drive you» + lead de 2 líneas, sticky (`top: 120px`). Columnas 6–12: lista de 6 filas separadas por línea `--border-on-light`. Cada fila: nombre en `--type-index` + una línea con un dato concreto en `--type-dispatch` + link. Al hover/focus de una fila: la foto de esa fila aparece en un marco 4:5 de 280 px de ancho anclado al borde derecho de la fila (clip-path, ver motion), y la línea inferior de esa fila pasa a dorado deep.
- Mobile: H2 + lead arriba; filas con miniatura 1:1 de 64 px a la derecha (siempre visible), nombre 28 px, dato debajo; alto de fila 92 px.
- Filas y fotos:

| Fila | Dato (redactar con contenido real) | Foto | Link |
|---|---|---|---|
| Airports & private aviation | Meet & greet at DCA, IAD, BWI and the FBO lobby | `infinity-limo-washington-dc-luxury-suv-car-service-0299.webp` | `/airport-pick-and-drop-in-washington-dc` |
| Corporate & executive | One team for assistants, roadshows and accounts | `infinity-limo-washington-dc-mercedes-s-class-car-service-0129.webp` | `/corporate-travel-services-in-washington-dc` |
| Hourly & point-to-point | A car that waits, or one direct ride | `infinity-limo-washington-dc-luxury-suv-car-service-waldorf-astoria-0612.webp` | `/hourly-as-directed-chauffeur-service` |
| Weddings, prom & wine tours | The day planned around your timeline | `infinity-limo-washington-dc-professional-chauffeur-service-0798.webp` | `/wedding-transportation-in-washington-dc` |
| Groups & shuttles | Sprinters to motorcoaches, one dispatch | `infinity-limo-washington-dc-sprinter-van-transportation-exterior-0137.webp` | `/group-transportation-in-washington-dc` |
| Arlington Cemetery & funerals | Quiet, punctual service for families | `infinity-limo-washington-dc-luxury-suv-car-service-scenic-0024.webp` | `/arlington-cemetery-professional-funeral-transportation-in-washington-dc` |

Sin flechas en títulos; el link es la fila entera con `aria-label` y un ↗ chico al final de la línea de dato.

### 3.4 Sección 3 · Flota en el cordón (onyx) (detalle en §5)

- Desktop: columnas 1–3 lista de categorías (texto, la activa con marca dorada de 24 px a la izquierda); columnas 4–12 escenario 3:2 con la foto real de la categoría, la línea de cordón dorada a ancho completo del escenario a la altura del piso de la foto (82%), y debajo una fila de datos tabulares: pasajeros · valijas · modelos. Botón «See the full fleet» + «Quote this vehicle» (prefill `vehicle_category`).
- Mobile: H2 + carrusel horizontal nativo (`scroll-snap-type: x mandatory`), slides de 86vw, foto 3:2, datos debajo, línea de cordón bajo la foto. Indicador `03 / 09` en `--type-caption`, sin dots.
- Categorías y orden: Sedan, Mercedes S-Class, SUV, Luxury SUV, Escalade IQL, Sprinter, Executive Sprinter, y bajo un separador «By partner»: Stretch, Minibus, Motorcoach (Maybach por partner solo en texto, sin foto). Datos desde `lib/data/fleet.ts` corregido al Intake (minibús 22–38). No publicar número total de flota hasta que AD lo cierre con el cliente.

### 3.5 Sección 4 · Dónde te espera el chofer (oxblood)

Propósito: la prueba práctica que más diferencia a Infinity. Es la única banda oxblood de la home.
- Desktop: H2 «Where your chauffeur waits» en col 1–5; a la derecha (col 6–12) tabla de despacho de 5 filas sin cajas, separadas por línea `--border-on-dark`: código grande (Urbanist 500, 48 px, gold) + nombre + punto de encuentro + link.

| Código | Punto de encuentro (Intake, vía feedback) | Link |
|---|---|---|
| DCA | Baggage claim, with a name sign | `/dca-airport-limousine-car-service` |
| IAD | Arrivals hall, with a name sign | `/iad-airport-limo-car-service` |
| BWI | Baggage claim, with a name sign | `/bwi-airport-limo-car-service` |
| FBO | Inside the FBO lobby | `/private-aviation-fbo-transportation` |
| WAS | Union Station (punto a confirmar con cliente) | `/washington-union-station-car-service` |

- Debajo, una reseña real que nombra aeropuerto (de `lib/data/reviews.json`, autor Steve Howard, DCA): cita en Urbanist 400 28 px, máx. 48ch, firma `Steve Howard · Google review`.
- Mobile: tabla apilada, código 36 px a la izquierda y texto a la derecha (grid `64px 1fr`), reseña recortada a 3 líneas con «Read more» (`<details>`).
- Foto que cruza el corte hacia la sección 5: `infinity-limo-washington-dc-professional-chauffeur-service-0121.webp` (1200×628), col 7–12 en desktop, ancho completo en mobile, 16:9.

### 3.6 Sección 5 · Choferes y oficina (ivory)

Propósito: personas reales y la voz del Intake.
- Desktop: foto grande `infinity-limo-washington-dc-professional-chauffeur-service-0279.webp` (tres choferes con Escalades) en col 1–7, 3:2, pie «Infinity chauffeurs · Cadillac Escalade ESV». Col 8–12: H2 corto («The office answers. The chauffeur is already there.» como propuesta de copy) + tres hechos del Intake en filas con línea, no tarjetas: `24/7 office, replies in minutes` / `Chauffeurs with 6 to 8 years at Infinity, several bilingual` / `Government building security protocols`. Luego 2 reseñas cortas que nombran chofer (Jesus, Ahmed, Luis; **nombres solo con OK del cliente**, ver pendientes) y link «All 297 reviews on Google».
- Línea final de la sección: «Member of NLA · GBTA · VLA · MLA · CTANJ · PAX» en texto + link a `/memberships-affiliations`. Logos solo cuando lleguen los oficiales en SVG/PNG transparente (hoy 37×36 ampliados: no usar).
- Mobile: foto a ancho completo 4:3, luego texto, luego reseñas en `scroll-snap` horizontal de 2 ítems.

### 3.7 Sección 6 · Cierre (foto a ancho completo)

- `infinity-limo-luxury-fleet-washington-dc-bottom-hero-sharp.webp` (1920×1440), `object-position: 60% 70%`, alto `min(80vh, 720px)` desktop / 420 px mobile, scrim onyx desde abajo (0 → 0.85).
- Encima, alineado abajo a la izquierda: H2 «Tell us the flight, the address or the date.» (propuesta), dos botones: «Request a Quote» (gold) y «Call 703-310-6160» (outline dark). Reemplaza la banda «Request a Quote» del footer en la home; en el resto de páginas la banda del footer se mantiene pero sin panel redondeado.

### 3.8 Itinerarios

Se retira el carrusel «Route 03 / 08». Las 8 rutas de `lib/data/itineraries.ts` pasan a `/get-a-quote` como chips «Common trips» encima del paso 1: al tocar uno se precarga `service_type` (y aeropuerto si aplica). Sin flechas en los textos («Airport to hotel», no «Airport → Hotel»).

---

## 4. Hero

### 4.1 Desktop (≥ 900 px)

- Banda onyx a ancho completo, `min-height: 100dvh` con `max-height: 960px` y mínimo 680 px; la nav queda encima, transparente (texto ivory) y pasa a onyx 92% al scrollear 24 px.
- Media cubre todo el hero (`object-fit: cover`). Scrim: `linear-gradient(90deg, rgba(21,18,15,.88) 0%, rgba(21,18,15,.55) 38%, rgba(21,18,15,0) 70%)` + `linear-gradient(180deg, transparent 55%, rgba(21,18,15,.9) 100%)`.
- Texto en col 1–6, alineado arriba a 22vh: eyebrow (1 de las 2 permitidas) «Washington DC · Virginia · Maryland», H1 display en 2 líneas, lead de 1 línea.
- Widget: anclado al pie del hero en col 1–12, fondo `rgba(21,18,15,.72)` con borde superior `--curb-line` dorado (la línea de cordón del hero), tabs de servicio + una fila de campos (como hoy) — **la imagen se ve detrás del widget**, como pidió Hamid. Campos ivory/paper 56 px de alto.
- Franja de prueba debajo del widget, dentro del hero, 40 px, `--type-dispatch` ivory muted, separada por `·`.
- Pie de foto del frame activo arriba a la derecha (`--type-caption`, ivory 70%).
- Control de video/slides: botón pausa/play 40×40 abajo a la derecha, siempre visible (WCAG 2.2.2).

### 4.2 Mobile (390 × 844), ver video y formulario a la vez

Composición vertical, sin superponer el formulario a la imagen:

| Bloque | Alto |
|---|---|
| Nav (logo + Call + menú) sobre la media, transparente | 64 (superpuesta) |
| Media 4:3 → `height: max(280px, 38svh)` con H1 en 2 líneas (40 px) abajo a la izquierda sobre scrim | 320 |
| Widget sobre onyx, sin tarjeta blanca: chips de servicio en scroll horizontal (40), Pickup (56), Drop-off (56), Date + Time en una fila (56), Continue (52), gaps 8 | ≈ 300 |
| Franja de prueba en una línea con scroll si no entra | 36 |
| **Total** | ≈ 660 + padding: entra completo en 844 |

- El widget sube 32 px sobre la media con un degradado onyx (la imagen sigue detrás del borde superior del formulario).
- Se quitan del mobile el título «Request a Quote» y «Step 1 of 4» del widget; el paso se indica en el botón: «Continue · 1 of 4».
- El lead del hero no se muestra en mobile (ya es así).

### 4.3 Video (cuando llegue «Infinity DC»)

- Archivos: `public/videos/hero-infinity-dc-1920.mp4` (H.264, 1920×1080, 24 fps, 12–18 s, sin pista de audio, ≤ 3,5 MB) y `hero-infinity-dc-mobile.mp4` (1080×810 4:3 recortado al centro de interés, ≤ 1,5 MB); póster `hero-infinity-dc-poster.webp` (primer frame, 1920×1080, ≤ 180 KB) y `…-poster-mobile.webp`.
- Corte: B/N, tomas de autos llegando y de choferes, sin texto quemado ni logos de terceros; loop sin salto (primer y último frame casi iguales, o fundido de 0,5 s en edición).
- `<video muted playsInline loop autoPlay preload="metadata" poster>`; la fuente se elige en un client component con `matchMedia('(min-width: 900px)')` antes de asignar `src`, para no descargar las dos.
- `prefers-reduced-motion: reduce` o `Save-Data`: no autoplay; queda el póster y el botón play.
- Si el video falla, queda el póster: nunca fondo vacío.

### 4.4 Interino hasta el film (solo fotos reales)

Secuencia de 4 stills B/N, ≥ 1920 px de ancho:

1. `infinity-limo-washington-dc-luxury-vehicle-fleet-0254.webp` (1920×810, Marine Corps War Memorial) · `object-position: 50% 70%` · también póster y LCP (`priority`).
2. `infinity-limo-washington-dc-sprinter-van-transportation-union-station-0425.webp` (1920×1080) · `40% 70%`.
3. `infinity-limo-washington-dc-luxury-vehicle-fleet-0186.webp` (1920×1080, S-Class, Cadillac, Mercedes EQ y Sprinters) · `50% 65%`.
4. `infinity-limo-washington-dc-luxury-suv-car-service-exterior-0014.webp` (1920×1080, Navigator de frente) · `50% 60%`.

Mobile usa los mismos con `object-position` ajustado al auto. Solo el primer frame carga con `priority`; los otros 3 con `loading="lazy"` y se insertan después de `load`. Nota: 1920 px rinde a ~1,3x en 1440 retina; aceptable en B/N, pero pedir a AD los originales del Drive (174 fotos) ≥ 2880 px para reemplazar.

---

## 5. Flota

### 5.1 Interino (ya, con assets reales)

- Se retiran los recortes de `public/images/fleet/*-live.webp` (145–575 px) y `FEATURED_VEHICLES` (Continental, XTS, XT6, Escalade Limo no están en el Intake). Home y `/fleet` leen la misma lista (`FLEET`).
- Una foto real de sesión por categoría, B/N, **recorte 3:2 uniforme**, auto ocupando 72–82% del ancho, piso a 82% del alto (la línea de cordón se dibuja en CSS sobre ese 82%, así todas se alinean aunque el fondo cambie). Frente hacia la izquierda cuando existe; **no espejar** fotos (placas, logos y texto quedan invertidos).

| Categoría | Archivo | Px | Orientación | Nota |
|---|---|---|---|---|
| Sedan | `infinity-limo-washington-dc-mercedes-s-class-car-service-0129.webp` | 1024×768 | trasera 3/4 | Es un Lincoln Continental: confirmar que sigue en flota; si no, recorte del Cadillac de `…fleet-0186` |
| Mercedes S-Class | `infinity-limo-washington-dc-mercedes-s-class-car-service-0005.webp` | 1024×768 | frente izq. 3/4 | |
| SUV | `infinity-limo-washington-dc-luxury-suv-car-service-0611.webp` | 1200×628 | perfil izq. | Capitolio de fondo |
| Luxury SUV | `infinity-limo-washington-dc-luxury-suv-car-service-dc-landmark-0040.webp` | 1200×628 | perfil izq. | Capitolio de fondo |
| Escalade IQL | `infinity-limo-washington-dc-luxury-suv-car-service-curbside-0374.webp` | 1600×1199 | frente | confirmar que es IQ/IQL |
| Sprinter | `infinity-limo-washington-dc-sprinter-van-transportation-exterior-0335.webp` | 1200×628 | frente izq. 3/4 | |
| Executive Sprinter | `infinity-limo-washington-dc-sprinter-van-transportation-exterior-0079.webp` | 1200×628 | perfil der. | única de perfil puro; marcar para reemplazo |
| Stretch (partner) | `stretch-limo-mkt-exterior-infinity-limo-car.webp` | 1000×666 | perfil izq. | convertir a B/N |
| Minibus (partner) | `minibus.webp` | 640×480 | frente izq. | baja resolución: mostrar ≤ 400 px |
| Motorcoach (partner) | `motorcoach.webp` | 1200×809 | frente izq. 3/4 | convertir a B/N |

- Tamaño de escenario: ≤ 760 px de ancho en desktop (las fotos de 1024–1200 rinden a ~1,5x). En `/fleet` grilla de 2 columnas (no 3) con el mismo recorte.

### 5.2 Set definitivo (para AD)

- **Perfil izquierdo puro** (lado conductor, frente hacia la izquierda del cuadro), cámara a la altura del centro de rueda (≈ 55 cm), 70–85 mm equivalentes, a 10–12 m para no deformar.
- **Misma escala real para todo el set**: una sola relación px/metro, así el S-Class se ve más corto que la Sprinter. Lienzo 3200×1600 (2:1), piso a 80% del alto, punta delantera a 6% del borde izquierdo para el vehículo más largo; los demás alineados por la rueda delantera.
- Luz pareja (día nublado o softbox lateral grande), mismo grading B/N para todos, sin reflejos de personas.
- Entregables por vehículo: (a) recorte con alfa en WebP/PNG 3200 px + sombra de contacto en capa aparte (elipse, 10–14% opacidad, 4% del alto); (b) compuesto sobre Onyx `#15120F`; (c) compuesto sobre Ivory `#F3EEE4`. Mínimo 2x del máximo mostrado (1400 px CSS → 2800 px).
- Nombres: `fleet-<slug>-profile-3200.webp` con el slug de `lib/data/fleet.ts`.

---

## 6. Páginas de servicio, aeropuerto y zona

### 6.1 Común a todas

- **Widget arriba en todas** (31 rutas que hoy usan `ServicePage`), con servicio preseleccionado. Desktop 1440×900: el botón Continue visible sin scroll. Mobile 390×844: widget completo dentro de 1,1 pantallas.
- Hero interno desktop: grilla 12 col; col 1–5 sobre el fondo del arquetipo: H1, lead (2 líneas máx.), widget vertical (tarjeta 16 px, campos apilados); col 6–12 foto a sangre hasta el borde derecho, alto `min(78vh, 720px)`, pie de foto abajo. Mobile: foto 3:2 arriba (≈ 260 px), H1, widget con el servicio como chip fijo (no select) + campos del preset + Continue.
- Se retiran: `ServiceIntro` con 4 tarjetas de «points», `CardGrid` de use cases, `LinkGrid` «Continue planning» (pasa a una línea de links de texto «Also useful: …» antes del footer), la palabra «planned around» y variantes.
- FAQ con línea divisoria, sin cajas; las políticas (PDF de Mauricio, pendiente) entran como preguntas en Arrival y Business.

### 6.2 Arquetipos y orden de bloques

**A · Arrival (logística de llegada)** — fondo onyx arriba, ivory abajo.
1. Hero + widget preset aeropuerto.
2. «Where your chauffeur waits»: punto de encuentro de ese aeropuerto en grande + 3 datos de despacho (qué mandar: aerolínea y número de vuelo, o FBO y matrícula; cuánto espera; cómo te contacta). Para FBO: «Tail number and FBO name. We track the aircraft, not the airline».
3. «If the flight is late»: texto corto de política de espera (del PDF de Mauricio; bloque oculto hasta tenerlo, no inventar plazos).
4. Reseña real que nombra el aeropuerto (IAD: Luis o Mauricio sobre Dulles; DCA: Steve Howard; BWI: la de Dulles/BWI garage). Cita grande sobre ivory.
5. Vehículos que encajan: fila de 3 fotos 3:2 con línea de cordón (no 4 tarjetas).
6. FAQ.
7. Links de texto relacionados.

**B · Business (cuenta y proceso)** — ivory dominante, una banda onyx.
1. Hero + widget preset.
2. Historia de respuesta (Intake): «The first law firm chose us because we answered in 5 minutes and called in 10.» como cita de empresa, no de cliente inventado.
3. Proceso horizontal en banda onyx: 3 pasos (usar `STEPS_PROGRAM`; para grupos `STEPS_GROUP` recortado a 3) sobre una línea de cordón con nodos, no cajas numeradas 01–04.
4. Quién reserva: dos columnas de texto (Executive assistants / Travel managers) con lo que reciben.
5. Vehículos (3 fotos) + para grupos la escala Sprinter → Minibus → Motorcoach en fila.
6. FAQ (incluye políticas, facturación y depósito del Intake 3.4).
7. Links de texto.

**C · Occasion (emocional, guiado por foto)** — foto a sangre, banda oxblood.
1. Hero full-bleed (foto 100% ancho, widget superpuesto abajo como en la home), preset evento.
2. Galería asimétrica de 3 fotos reales (una 4:5 grande + dos 3:2), con pies.
3. «The day»: línea de tiempo vertical (pickup, ceremonia/cena/viñedo, regreso) en banda oxblood, texto ivory.
4. Reseña que nombra la ocasión (boda: Irfan, Sprinter de lujo).
5. Vehículos, con «Stretch by partner» explícito.
6. FAQ.

**D · Quiet (Arlington y funerales)** — fondo `--surface-quiet`, sin dorado salvo el botón, sin oxblood.
1. Hero sin superposición: H1, lead sobrio, foto 4:5 enmarcada a la derecha (no a sangre), teléfono como acción primaria al mismo nivel que el widget (muchas familias llaman).
2. Qué esperar el día (coordinación con la funeraria, horario de llegada; datos a confirmar con el cliente).
3. Vehículos para la familia (2 fotos).
4. FAQ breve. Motion: solo fundido de opacidad, sin parallax ni conteos.

**Index (hubs y zonas)** — plantilla, no arquetipo de experiencia.
1. Hero + widget genérico.
2. Índice tipográfico de hijos (mismo componente que la sección 2 de la home).
3. Cobertura: lista de lugares en 2–3 columnas de texto (ciudades, condados, aeropuertos) + 1 foto.
4. FAQ.

### 6.3 Preset del widget

Extender `PREFILL_FIELDS` con `airport_direction`, `aviation_type`, `fbo_name`, `tail_number`, `event_details`, `hourly_duration`, `passengers`. `QuoteWidget` recibe `preset` y `variant: "home" | "page"`; en `page` muestra el servicio como chip fijo y solo los campos del preset.

### 6.4 Mapa de rutas

| Ruta | Arquetipo | Foto hero (`session/`) | Preset del widget |
|---|---|---|---|
| `/services` | Index | `infinity-limo-washington-dc-luxury-vehicle-fleet-0186.webp` | genérico |
| `/point-to-point-transportation` | B | `infinity-limo-washington-dc-luxury-suv-car-service-dc-landmark-0136.webp` | Point-to-Point |
| `/hourly-as-directed-chauffeur-service` | B | `infinity-limo-washington-dc-luxury-suv-car-service-waldorf-astoria-0115.webp` | Hourly + `hourly_duration` |
| `/charter-bus-service-washington-dc` | B (grupos) | `motorcoach.webp` (B/N) | Group + `passengers` |
| `/washingtondc-city-tour-private` | C | `infinity-limo-washington-dc-luxury-suv-car-service-dc-landmark-0040.webp` | Tours / Custom |
| `/wedding-transportation-in-washington-dc` | C | `infinity-limo-washington-dc-professional-chauffeur-service-0798.webp` (galería: `…-0217`, `…-0246`) | Meetings & Events, `event_details=Wedding` |
| `/prom-services-in-washington-dc` | C | `stretch-limo-escalade-jet-door-exterior.webp` (B/N, «by partner») | Meetings & Events, `event_details=Prom` |
| `/wine-tour-services-in-washington-dc` | C | `infinity-limo-washington-dc-sprinter-van-transportation-exterior-0079.webp` (no hay foto de viñedo: pedir en Drive) | Tours / Custom, `event_details=Wine tour` |
| `/arlington-cemetery-professional-funeral-transportation-in-washington-dc` | D | `infinity-limo-washington-dc-luxury-vehicle-fleet-0254.webp` (contraste bajado) | Point-to-Point, `event_details=Arlington National Cemetery` |
| `/corporate-travel-services-in-washington-dc` | B (hub) | `infinity-limo-washington-dc-mercedes-s-class-car-service-0129.webp` | Point-to-Point |
| `/executive-car-service-washington-dc` | B | `infinity-limo-mercedes-s-class-tall-0018.webp` (Waldorf) | Point-to-Point |
| `/corporate-transportation-accounts` | B | `infinity-limo-washington-dc-luxury-vehicle-fleet-0790.webp` | Point-to-Point |
| `/corporate-roadshow-transportation` | B | `infinity-limo-luxury-suv-tall-0696.webp` | Hourly |
| `/employee-transportation-services` | B (grupos) | `groups-sprinter-lineup.webp` (B/N) | Group |
| `/meetings-conferences-transportation` | B | `infinity-limo-washington-dc-sprinter-van-transportation-exterior-0137.webp` | Meetings & Events |
| `/convention-transportation-washington-dc` | B (grupos) | `infinity-limo-washington-dc-luxury-vehicle-fleet-0429.webp` | Group + `passengers` |
| `/group-transportation-in-washington-dc` | B (hub grupos) | `groups-sprinter-streetscape.webp` (B/N) | Group + `passengers` |
| `/hotel-event-shuttle-service` | B (grupos) | `infinity-limo-washington-dc-sprinter-van-transportation-0621.webp` | Group |
| `/shuttle-service-and-contract-services-in-washington-dc` | B (grupos) | `infinity-limo-washington-dc-sprinter-van-transportation-exterior-0527.webp` | Group |
| `/airport-pick-and-drop-in-washington-dc` | A (hub) | `infinity-limo-washington-dc-professional-chauffeur-service-0121.webp` | Airport, From Airport |
| `/dca-airport-limousine-car-service` | A | `infinity-limo-washington-dc-luxury-suv-car-service-0676.webp` | Airport, From Airport, pickup = Reagan National (DCA) |
| `/iad-airport-limo-car-service` | A | `infinity-limo-washington-dc-luxury-suv-car-service-0299.webp` | Airport, From Airport, pickup = Washington Dulles (IAD) |
| `/bwi-airport-limo-car-service` | A | `infinity-limo-washington-dc-luxury-suv-car-service-0012.webp` | Airport, From Airport, pickup = BWI Marshall |
| `/private-aviation-fbo-transportation` | A | `infinity-limo-washington-dc-mercedes-s-class-car-service-0584.webp` | Airport, `aviation_type=Private / FBO`, campos FBO + tail number |
| `/washington-union-station-car-service` | A | `infinity-limo-washington-dc-sprinter-van-transportation-union-station-0425.webp` | Point-to-Point, pickup = Washington Union Station |
| `/areas` | Index | `infinity-limo-washington-dc-luxury-suv-car-service-dc-landmark-0022.webp` | genérico |
| `/areas/limousine-and-car-services-in-washington-dc` | Index | `infinity-limo-washington-dc-luxury-suv-car-service-0611.webp` | genérico |
| `/areas/limousine-and-car-service-in-virginia` | Index | `infinity-limo-luxury-suv-tall-0582-scaled-1.webp` | genérico |
| `/areas/limousine-and-car-services-in-baltimore` | Index | `infinity-limo-washington-dc-luxury-suv-car-service-0314.webp` | genérico |
| `/maryland-chauffeured-transportation` | Index | `infinity-limo-washington-dc-luxury-suv-car-service-0227.webp` | genérico |
| `/nationwide-worldwide-chauffeured-transportation` | Index | `infinity-limo-washington-dc-luxury-vehicle-fleet-0667.webp` (576 px: solo 3:2 a ≤ 480 px; pedir reemplazo) | Point-to-Point |

Las fotos de aeropuerto no muestran aeropuertos: el `alt` describe lo que se ve (p. ej. «Cadillac Escalade ESV parked by a covered walkway»), nunca «at Dulles». Reemplazar por fotos en terminal cuando AD las ubique en el Drive.

Modelo de contenido (`lib/content/services/types.ts`): agregar `archetype`, `hero: { src; alt; caption?; position? }`, `quotePreset`, `meetPoint?`, `sendUs?: string[]`, `review?: { author: string }` (lookup en `reviews.json`), `gallery?`, `dayTimeline?`; `intro.points` y `useCases` quedan deprecados.

---

## 7. Motion (intención; se ejecuta en la iteración emil)

Easing base: `--ease-out-expo` (ya existe) para entradas; `power2.inOut` para crossfades. Nada bloquea lectura, foco ni CTA: el contenido está en el HTML en su estado final y JS solo lo anima si `prefers-reduced-motion` no está activo y el elemento entra en viewport. Reusar `components/effects/Reveal.tsx` (IntersectionObserver + watchdog).

| Efecto | Propósito | Disparador | Elemento / propiedad | Duración / easing | Interrupción | Mobile | Reduced motion |
|---|---|---|---|---|---|---|---|
| Video o stills del hero | presencia en DC | load | stills: `opacity` crossfade + `scale` 1 → 1.04 | 7 s por frame, fade 1,2 s `power2.inOut` | botón pausa; pausa cuando el hero sale de viewport (IO) | crossfade sin scale | 1 frame fijo, sin autoplay |
| Entrada del H1 | primera lectura | load | líneas con máscara, `yPercent` 100 → 0 | 0,9 s expo, stagger 0,08 | — | igual | sin animación |
| Línea de cordón | firma | entra en viewport | `scaleX` 0 → 1, origin left | 0,9 s expo | una vez | igual | estática |
| Flota llegando | auto que llega de perfil | cambio de categoría o entrada | foto entra `xPercent` 8 → 0 + `opacity` 0 → 1 (primer 40%); la saliente `xPercent` 0 → −6 + fade 0,35 s | 0,9 s `power3.out` | `overwrite: "auto"` si se cambia rápido | sin JS: scroll-snap nativo, solo reveal | swap instantáneo |
| Reveal de bloques | ritmo | IO −12% | `y` 16 → 0 + `opacity` | 0,8 s expo; filas con stagger 0,06 | — | igual | visible |
| Parallax de fotos de banda | profundidad | scroll | `yPercent` −6 → 6, img a `scale(1.12)` | `scrub: true` | — | **off** < 900 px | off |
| Foto del índice | asociar servicio y lugar | hover/focus de fila | `clip-path: inset(100% 0 0 0)` → `inset(0)` | 0,45 s expo | cancela al salir de la fila | no aplica (miniaturas fijas) | aparece sin transición |
| Contadores | prueba con datos reales | entra en viewport | 0 → 13 y 0 → 297 (5.0 y 24/7 **no** cuentan) | 1,2–1,4 s `power2.out` | una vez | igual | valor final |
| Transición de página | continuidad | cambio de ruta | `app/template.tsx`: `main` `opacity` 0 → 1 + `y` 8 → 0 | 0,4 s expo, sin animación de salida | — | igual | sin animación |

Notas técnicas: el parallax es el único uso de ScrollTrigger; llamar `ScrollTrigger.refresh()` tras `document.fonts.ready` y `window.load` (el comentario de `Reveal.tsx` documenta posiciones viejas). Si falla, el parallax solo deja de moverse: nunca toca `opacity`. Sin loops perpetuos fuera del hero, sin efectos magnéticos ni cursores.

---

## 8. Componentes y tokens

**Tokens (`app/globals.css`)**: actualizar `--type-display`, `--type-h1`, `--type-h2`; agregar `--type-index`, `--type-dispatch`, `--section-pad-y`, `--gutter`, `--curb-line`, `--surface-quiet`; `--bg-page` → ivory; `--container-width` → 1360px. Retirar del uso de secciones `--frame-gutter`, `--frame-gap`, `--radius-panel`, `--vehicle-stage` (fondo radial de recortes).

**Nuevos**
- `Section` (`tone: onyx | ivory | oxblood | quiet`, `bleed`) reemplaza `Panel` para secciones.
- `HeroMedia` (client): video o stills, póster, control de pausa, reduced motion.
- `CurbLine`: línea dorada con animación opcional.
- `ServiceIndex`: filas tipográficas + foto (home, hubs, áreas).
- `FleetStage` (desktop) / `FleetRail` (mobile scroll-snap).
- `MeetPoints`: tabla de despacho de aeropuertos.
- `ReviewQuote`: cita grande desde `reviews.json` por autor.
- `PhotoBand`: foto a ancho completo con pie y parallax.
- `Caption`: pie de foto `Lugar · Vehículo`.
- `ProcessLine`: pasos sobre línea con nodos (arquetipo B).
- `DayTimeline`: línea vertical (arquetipo C).
- `ServiceHero` con variantes por arquetipo (A/B/Index: split; C: full-bleed; D: enmarcada).

**Cambian**
- `QuoteWidget`: props `preset` y `variant`; modo mobile sin tarjeta blanca; «Continue · 1 of 4».
- `ServicePage`: renderiza por `archetype`, no en orden fijo.
- `SectionHead`: `eyebrow` opcional y apagado por defecto.
- `Faq`: divisores en vez de cajas.
- `Footer`: credenciales (USDOT, WMATC, FMCSA MC-61190-C, Virginia DMV #1101, MWAA) y membresías en texto.
- `Nav`: transparente sobre hero onyx, sólida al scrollear.

**Se retiran**: `Itineraries`, `Stats` (como sección), `Memberships` marquee en la home, `FleetCarousel`/`FleetOptions`, `ServicesGrid`, `Standard`, `ReviewSlider` de la home, `CardGrid`, `LinkGrid` «Continue planning», `ServiceIntro` con points, `VehicleFit` con recortes, `ArrowDisc` dentro de títulos.

### Anti-patrones (no volver a hacer)

1. Eyebrow en mayúsculas en cada sección (máx. 2 por página).
2. Grilla de tarjetas tras grilla de tarjetas; prohibida la fila de 3 o 4 tarjetas iguales en la home.
3. Paneles redondeados con gap sobre un fondo de marco.
4. Flechas en títulos o en nombres de ruta («Airport → Hotel»), y guiones largos (U+2014) en copy, títulos y metadatos.
5. «Planned around…», «Thoughtful · Precise · Personal» como lema, «Mission, vision and goals».
6. Números no confirmados (23+ vehicles, 325+ reviews, 200+ partners).
7. Recortes de autos con ángulos, escalas y luces distintas; fotos estiradas por encima de su resolución (máx. 1,5x).
8. Fotos que muestren clientes, eventos o choferes que no existieron; fotos espejadas.
9. Dorado como degradado, glow o tinte de foto; más de una marca dorada por pantalla.
10. Carruseles con dots y contadores «03 / 08» como decoración; animaciones en loop fuera del hero.
11. Widget que tapa la imagen entera en mobile.

---

## 9. Aceptación comprobable

- Home a 390 px: alto total ≤ 4.800 px; a 1440 px ≤ 5.200 px.
- 390×844: se ven sin scroll al menos 260 px de media del hero, el H1 completo, todos los campos del widget y el botón Continue.
- 1440×900: el widget completo y la franja de prueba visibles sin scroll; la foto se ve detrás del widget.
- Ninguna sección de la home ni de servicios usa `Panel` redondeado; ninguna página tiene más de 2 eyebrows en mayúsculas.
- Todas las fotos salen de `public/images/photos/session/` o de una lista confirmada por AD; ninguna de la lista «No usar».
- Todas las fotos de flota en home y `/fleet` tienen el mismo aspecto 3:2 y la línea de cordón a la misma altura.
- Las 31 rutas de `ServicePage` tienen widget con preset y `archetype` asignado según §6.4; FBO muestra campo de tail number; aeropuertos llegan a `/get-a-quote` con aeropuerto cargado.
- Ningún título contiene «→» ni U+2014 (`grep -rn $'—' app components lib` vacío en copy visible).
- `prefers-reduced-motion`: hero sin autoplay, sin parallax, contadores en valor final, todo el contenido visible.
- Botón pausa del hero operable con teclado; foco visible en filas del índice, chips y tabs; contraste AA: ivory sobre onyx y oxblood, onyx sobre ivory y quiet, gold deep sobre ivory (texto ≥ 16 px 600 o línea).
- Sin scroll horizontal de página en 360–1920 px (los rails internos con scroll-snap sí).

---

## 10. Pendientes y supuestos

- **Film «Infinity DC»** y las 174 fotos / 11 videos del Drive: no disponibles; el interino usa solo stills de sesión.
- **Nombres de choferes** en reseñas (Jesus, Ahmed, Luis, Irfan, Tony, Mauricio): son reseñas públicas de Google, pero el feedback pide OK del cliente; hasta entonces, mostrar la reseña recortando el nombre o usar solo reseñas sin nombre.
- **Puntos de encuentro**: DCA/BWI baggage claim con cartel, IAD arrivals, FBO lobby salen del Intake vía feedback; Union Station a confirmar.
- **Políticas de espera y cancelación**: bloque reservado, sin texto hasta tener el PDF de Mauricio.
- **Total de flota** y «200+ partners»: no publicar hasta que AD cierre con el cliente.
- **Logos oficiales de membresías**: hasta tenerlos, texto.
- Pies de foto basados solo en nombre de archivo (Union Station, Waldorf `0115`/`0612`): confirmar.
- Conversión a B/N de las fotos de color: retoque de foto real (permitido); lo puede hacer AD o frontend con un script local fuera del bundle.
