# Style Guide — URAWAKE STACKHOUSE Portfolio

## Concepto visual

**Light Brutalist Editorial.** La base sigue siendo brutalist-glitch (tipografía masiva, reglas gruesas, glitch en el hero, nada de gradientes ni sombras suaves), pero el sitio ya no es todo negro: alterna superficies claras de papel con bloques oscuros de carbón, con más aire y un solo acento lima.

El hero, la banda del pitch y el footer se quedan en negro con su glitch neón: son el ADN de la marca. Las secciones que se leen (proyectos, precios, case studies, equipo) van en papel claro; las que dan ritmo (servicios, FAQ, Why Us) van en carbón.

---

## Paleta de colores

### Paleta editorial (principal)

| Token CSS     | Valor       | Uso                                                        |
|---------------|-------------|------------------------------------------------------------|
| `--paper`     | `#E8E8E5`   | Fondo de secciones claras: proyectos, precios, case studies, equipo, hoja de factura, panel del estimador |
| `--stone`     | `#B9B9B5`   | Gris claro de apoyo (reglas suaves, superficies secundarias) |
| `--ink`       | `#242424`   | Texto sobre papel y fondo carbón: servicios, FAQ, Why Us, 404, testimonial, project pages, propuesta Cajamarca |
| `--lime`      | `#D7FF35`   | Único acento: tarjeta destacada, contacto, hovers, chips, subrayados |
| `--rule-ink`  | `rgba(36,36,36,0.18)` | Separadores finos sobre papel                 |

**Lima sobre papel nunca va como color de texto** (no se lee). Sobre papel, el lima es una marca: fondo de chip (`.pricing-eyebrow`, `.cs-eyebrow`, `.card-subtitle`), subrayado grueso o línea de acento. Sobre carbón o negro sí puede ser texto.

### Paleta oscura (hero, pitch, footer)

| Token CSS         | Valor       | Uso                                      |
|-------------------|-------------|------------------------------------------|
| `--black`         | `#000000`   | Hero, banda del pitch, footer, chips del navbar |
| `--white`         | `#ffffff`   | Texto sobre negro                        |
| `--neon-green`    | `#39FF14`   | Solo en las capas de glitch del hero      |
| `--cyan`          | `#00FFFF`   | Capas de glitch (capa anterior)          |
| `--purple`        | `#8A2BE2`   | Capas de glitch alternadas               |
| `--dark-surface`  | `#0a0a0a`   | Superficies ligeramente elevadas         |
| `--border`        | `rgba(255,255,255,0.15)` | Separadores y bordes sutiles |
| `#ff0090`         | —           | Capa de glitch posterior (magenta)       |
| `#ff4d4d`         | —           | Estado de error en formulario            |

**Texto con opacidad reducida:**
- Cuerpo de texto secundario: `rgba(255,255,255,0.65)`
- Texto muted: `rgba(255,255,255,0.4)` – `rgba(255,255,255,0.2)`
- Placeholders: `rgba(255,255,255,0.15)`

---

## Tipografía

| Familia            | Dónde                                   | Uso                                                        |
|--------------------|-----------------------------------------|------------------------------------------------------------|
| **Archivo Black**  | `h1`–`h6`, títulos display              | Títulos, siempre uppercase                                 |
| **Inter**          | `p`, `span`, `li`                       | Cuerpo de texto, párrafos, inputs, opciones del estimador  |
| **MonoBlaze**      | `.mono`, slogan del hero, `TerminalCTA` | Labels, nav, meta, tags de stack, enlaces cortos           |

Las tres fuentes viven en `src/assets/fonts/` y se declaran en `src/index.css`.
(Bebas Neue, Space Grotesk y DM Mono ya no se usan; esta guía las documentaba por error.)

**Reglas tipográficas:**
- Todos los headings: `text-transform: uppercase`, `line-height: 1`
- Títulos grandes: siempre fluidos con `clamp()`
- MonoBlaze solo en tiradas cortas y en **uppercase**: su minúscula es estilizada y cansa en frases largas. Una frase completa en minúsculas va en Inter.
- Un componente no debe forzar `font-family: "Inter"` sobre un elemento con clase `.mono`; deja que la clase decida.
- Letter-spacing en labels: `0.1em`–`0.15em`; en títulos: `-0.02em` a `0.02em`

---

## Efectos y animaciones

### Glitch text (CSS)
Dos pseudo-elementos `::before` / `::after` con `clip-path: inset()` animado:
- `glitch-shift`: desplaza clips verticales aleatoriamente
- `rgb-split`: alterna `text-shadow` entre cyan/magenta y purple/neon-green
- Clase activadora: `.glitch-text` con `data-text` attribute

### Glitch title (Canvas / DOM — GlitchTitle.jsx)
- 220 capas en desktop, 50 en mobile
- Clases: `.glitch-title-wrapper`, `.glitch-word-layer`, `.glitch-letter-wrapper`, `.glitch-letter-base`, `.glitch-letter-layer`
- `will-change: transform, clip-path, opacity` en capas animadas

### Wipe-in on scroll (Services)
Texto que se "revela" al entrar al viewport:
- `.wipe-base`: color base muy tenue `rgba(255,255,255,0.08)`
- `.wipe-fill`: color lleno, clippeado con `clip-path: inset(0 100% 0 0)`
- Al añadir `.in-view`: `clip-path: inset(0 0% 0 0)` — transición `1.1s cubic-bezier(0.16,1,0.3,1)`
- Soporte para `--delay` CSS var por elemento

### Noise overlay (Hero)
SVG inline con `feTurbulence` (fractalNoise, `baseFrequency: 0.9`, 4 octavas), `opacity: 0.35`.

---

## Layouts

### Secciones principales
- Ritmo del home: hero negro → proyectos papel → pitch negro → servicios carbón → precios papel → FAQ carbón → contacto lima + papel → footer negro
- Páginas: case studies y equipo en papel; Why Us, project pages, 404 y testimonial en carbón; factura como hoja de papel sobre grunge carbón
- La propuesta de Sky Tours usa la marca del cliente (azul/naranja), no la de URAWAKE: no se toca con esta paleta
- Hero: `100vh`, contenido alineado `flex-start` (izquierda)
- About / Contact: `grid-template-columns: 1fr 1fr`, `gap: 5rem`, `padding: 6rem 4rem`
- Services: lista vertical de bloques, padding horizontal `4rem`
- Projects: stack de `.project-card` con `border-top: 1px solid var(--border)`, `padding: 4rem 4rem 5rem`

### Asymetría brutalist
El subtítulo del hero tiene `padding-left: 3rem` para crear desalineación deliberada. El subtítulo de proyectos usa `border-left: 6px solid var(--lime)` como ancla visual.

---

## Componentes reutilizables

### Accent line
`border-left: 5px solid var(--lime)` + `padding-left: 1.2rem` (sobre papel; 2px sobre oscuro). Una sola línea por bloque de contenido (p. ej. `.about-bio-group` envuelve todos los párrafos de una bio), nunca una por párrafo: repetida en cada bloque se lee como una fila de alertas.

### Prefijo `//`
Es la voz de "comentario de código" de la marca y solo funciona si es escasa. Se usa en tres sitios: el slogan del hero (`// BUILD CONSCIOUS. CODE AWAKE.`), la acción del `TerminalCTA` (`// Let's talk`) y el código del 404. Labels, eyebrows, enlaces y documentos de cliente (facturas, propuestas) van sin `//`.

### Colores de glitch
Cyan, magenta, púrpura y el verde neón existen solo dentro de efectos glitch (capas RGB del hero, `.glitch-text`); el cyan también en el fondo del collage de retratos del equipo. Cualquier otro acento (hovers, labels, links, botones) es `--lime`.

### Copy
Voz directa y concreta: nombrar clientes, herramientas y resultados reales (Stripe, Gmail, Airbnb/Viator, FareHarbor) en vez de frases genéricas ("built to scale", "without friction", "at full force"). Sin em dashes en el copy; usar dos puntos, comas o una frase nueva.

### Corner accents (portrait placeholder)
`::before` / `::after` con `border-width` parcial para esquinas (top-left y bottom-right).

### Stack tags
```css
font-family: "MonoBlaze"; font-size: 0.65rem; letter-spacing: 0.1em;
text-transform: uppercase; padding: 0.3rem 0.7rem;
border: 1px solid rgba(255,255,255,0.2);
```

### Botón principal
Borde de 3px en `currentColor`, fondo transparente, sin border-radius. Hover sobre papel: fondo carbón, texto lima. Botones de pago/envío: fondo lima, texto y borde carbón.

### Titulares en outline
Sobre papel, el segundo de cada par de titulares gigantes va en outline (`color: transparent; -webkit-text-stroke: 3px var(--ink)`, 1.5px en mobile), igual que el "HOW MUCH?" del contacto. Mantiene el ritmo alterno sin usar lima como texto.

### Chips del navbar
El logo y el hamburger blancos van dentro de una caja negra (`background: #000`, borde `rgba(255,255,255,0.15)`), igual que la barra de links, para que se vean al pasar sobre secciones claras.

### Slider arrows
Borde lima, visibles solo en hover del wrapper (`opacity: 0 → 1`). Hover del arrow: fondo lima, texto negro.

### Nav dropdown
Fondo `#000`, `border: 1px solid var(--border)`, links en MonoBlaze uppercase. Hover: color lima + `padding-left` aumentado (shift derecha de 1.2 → 1.6rem).

---

## Cards de proyectos — temas

Las cards del home van en papel (`--paper`) con reglas de 2px en carbón, imagen a todo color, número de registro (01–05) arriba a la derecha y el subtítulo como chip de categoría en lima.

| Clase         | Fondo     | Texto | Acento           |
|---------------|-----------|-------|------------------|
| `.card-dark`  | `#000`    | `#fff`| lima             |
| `.card-light` | `#fff`    | `#000`| negro invertido  |

---

## Responsive

| Breakpoint      | Descripción                                      |
|-----------------|--------------------------------------------------|
| `≤ 768px`       | Mobile: grids a 1 columna, padding reducido (~1.2rem), fuentes más pequeñas |
| `769px – 1024px`| Tablet: padding intermedio (~2–2.5rem)           |
| `> 1024px`      | Desktop: diseño completo                         |

**Imágenes en mobile:**
- Portrait: `height: 340px` → `280px` (placeholder)
- Project images: `max-height: 240px`

**Textos fluidos:** todos los títulos display usan `clamp()` para escalar entre mobile y desktop sin media queries adicionales.
