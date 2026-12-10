---
name: Farmacia Roca
description: Farmacia de barrio presentada como marca de salud seria; azul marino y celeste del logo sobre blanco, en bloques muy redondeados.
colors:
  navy: "#0f2d4a"
  navy-osc: "#0a2238"
  azul: "#1a5f9e"
  azul-hover: "#134b7e"
  celeste: "#eaf4fb"
  celeste-2: "#d7e9f6"
  celeste-borde: "#bcd7ec"
  tinta: "#12212f"
  tinta-suave: "#4a5a68"
  borde-campo: "#6f8aa0"
  verde: "#1b7443"
  ambar: "#9a4a12"
  rojo: "#b8322a"
  blanco: "#ffffff"
typography:
  display:
    fontFamily: "Manrope, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.4rem, 5.2vw, 4.1rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  chico: "14px"
  base: "24px"
  grande: "32px"
  pill: "999px"
spacing:
  gutter: "20px"
  block-gap: "16px"
  block-pad: "28px"
  block-pad-lg: "56px"
  section: "clamp(72px, 9vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.azul}"
    textColor: "{colors.blanco}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.azul-hover}"
  button-light:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "50px"
  button-light-hover:
    backgroundColor: "{colors.celeste}"
  button-outline-light:
    textColor: "{colors.blanco}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "50px"
  input:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.chico}"
    padding: "12px 15px"
  chip:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.pill}"
    padding: "6px 17px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.blanco}"
  block-celeste:
    backgroundColor: "{colors.celeste}"
    rounded: "{rounded.grande}"
    padding: "56px"
  block-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.blanco}"
    rounded: "{rounded.grande}"
    padding: "56px"
  card:
    backgroundColor: "{colors.blanco}"
    rounded: "{rounded.base}"
    padding: "28px"
  status-pill:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.verde}"
    rounded: "{rounded.pill}"
    padding: "7px 16px 7px 13px"
---

# Design System: Farmacia Roca

## Overview

**Creative North Star: "El mostrador en orden"**

La farmacia de barrio vista como una marca de salud seria: sobria, clara y cercana. Mucho blanco, el azul marino y el celeste del logo, y el contenido agrupado en bloques grandes de esquinas muy redondeadas que se leen como mostradores ordenados: cada bloque resuelve una sola cosa (consultar, encargar, pedir turno, llegar). Nada lúdico, nada de vidriera ni vinilos; el tono es de servicio profesional que habla de vos a vos.

La densidad es baja y respirada. La jerarquía se arma con una sola sans (Manrope) variando peso y tamaño, nunca con una segunda familia. La profundidad es suave: tres planos (blanco, celeste, marino) más sombras difusas teñidas de marino. La fotografía va grande, recortada con la misma esquina redondeada que los bloques, y el frente real del local se muestra tal cual.

El color de estado es funcional y escaso: verde abierto, ámbar cierra pronto, rojo cerrado o error. Fuera de eso, todo es marino, azul de acción y celeste.

**Key Characteristics:**
- Blanco dominante, bloques celeste y marino como superficies de sección.
- Esquinas muy redondeadas (24 y 32px) en bloques y fotos; botones, chips y etiquetas en píldora.
- Una sola familia, Manrope, con títulos en 800 y tracking negativo.
- Sombras largas, difusas y teñidas de marino; nunca duras ni desplazadas.
- Acción primaria siempre en azul (#1a5f9e) con texto blanco; WhatsApp es la acción protagonista.

## Colors

Paleta fría y contenida tomada del logo: marino profundo, azul de acción y celestes suaves sobre blanco, con tres colores de estado reservados.

### Primary
- **Marino Roca** (navy): títulos, texto de etiquetas, chip seleccionado, fondo del bloque de horario y del encargo. Es la voz de la marca.
- **Marino Noche** (navy-osc): solo el pie de página, un escalón más oscuro que el bloque marino para cerrar la página.

### Secondary
- **Azul Acción** (azul): botones primarios, enlaces de servicio, íconos de datos, anillo de foco y primer botón de la barra móvil. Blanco encima pasa AA.
- **Azul Acción Hundido** (azul-hover): hover del botón primario.

### Tertiary
- **Celeste Aire** (celeste): fondo del bloque de portada, botones de la barra móvil, hover del botón claro.
- **Celeste Línea** (celeste-2): borde de tarjetas blancas y divisores de listas.
- **Celeste Borde** (celeste-borde): contorno de las píldoras de obras sociales y color de la barra de scroll.

### Neutral
- **Tinta** (tinta): texto de cuerpo.
- **Tinta Suave** (tinta-suave): bajadas, intros, notas y enlaces del menú en reposo.
- **Gris Campo** (borde-campo): contorno de campos y chips sin seleccionar (contraste 3:1 sobre blanco).
- **Blanco** (blanco): fondo de página, tarjetas, campos y texto sobre marino.

### Estado
- **Verde Abierto** (verde): punto y palabra "Abierto"; confirmación de formulario.
- **Ámbar Cierra Pronto** (ambar): punto y palabra cuando falta poco para cerrar.
- **Rojo Corazón** (rojo): punto y palabra "Cerrado", campos inválidos y mensajes de error.

### Named Rules
**The Red Heart Rule.** El rojo del corazón del logo solo dice "cerrado" o "hay un error". Nunca decora, nunca es acción, nunca es acento.

**The One Action Color Rule.** Toda acción primaria es azul con texto blanco. Sobre fondo marino la acción pasa a botón blanco con texto marino; no aparece un segundo color de acción.

## Typography

**Display Font:** Manrope (fallback system-ui, -apple-system, Segoe UI, Roboto, sans-serif)
**Body Font:** Manrope (misma familia)

**Character:** Una sans geométrica-humanista, autoalojada como variable (200 a 800), que da seriedad en peso 800 con tracking cerrado y queda cálida y legible en cuerpo regular.

### Hierarchy
- **Display** (800, clamp 2.4rem a 4.1rem, 1.02): solo el H1 de la portada.
- **Headline** (800, clamp 1.9rem a 2.75rem, 1.1): títulos de sección; en blanco sobre el bloque marino.
- **Title** (800, 1.3rem; 1.15rem en listas; hasta 2rem en el bloque de encargo): títulos de tarjeta y de servicio.
- **Body** (400, 1.0625rem, 1.6): texto corrido; bajada e intro en Tinta Suave con medida de 46 a 56ch.
- **Label** (700, 1rem, 1.2): botones, píldoras y enlaces; las etiquetas de formulario y leyendas van en 800 marino. Notas en 0.9 a 0.95rem.

### Named Rules
**The One Family Rule.** Jerarquía por peso y tamaño dentro de Manrope. No se suma una segunda familia ni se usan versalitas, mayúsculas espaciadas o antetítulos sobre los títulos.

**The Tabular Hours Rule.** Los horarios usan cifras tabulares para que las columnas de horas se alineen.

## Layout

Contenedor centrado de 1240px con 20px de margen lateral. Página de una columna de secciones apiladas con aire entre ellas (72 a 112px fluido). Cada sección es un bloque de ancho completo del contenedor.

Por debajo de 960px todo apila en una columna: texto primero, foto debajo. Desde 960px los bloques de portada, turnos y horario pasan a dos columnas casi iguales (48 a 56px de separación) con la foto estirada a la altura del texto; servicios usa 1.25fr / 1fr. El menú se mueve a la derecha del logo en escritorio y queda en una fila desplazable debajo en el celular.

En el celular, una barra fija inferior de tres botones (WhatsApp, Llamar, Cómo llegar) reemplaza la navegación de acción; el cuerpo reserva 76px abajo para no taparla. Desaparece desde 960px. El encabezado es pegajoso y gana una sombra suave al hacer scroll.

## Elevation & Depth

Sistema híbrido: la profundidad principal es tonal (blanco, celeste, marino) y las sombras son ambientales, largas, difusas y teñidas de marino, nunca negras ni desplazadas.

### Shadow Vocabulary
- **Sombra** (`0 18px 40px -24px rgba(15,45,74,.35)`): tarjeta flotante sobre una superficie: la consulta de portada, el bloque de turnos.
- **Sombra suave** (`0 8px 24px -16px rgba(15,45,74,.3)`): elementos chicos sobre celeste, como la píldora de estado.
- **Halo de botón** (`0 10px 22px -12px rgba(26,95,158,.75)`): debajo del botón primario.
- **Encabezado al scroll** (`0 6px 20px -14px rgba(15,45,74,.45)`) y **barra móvil** (`0 -8px 24px -16px rgba(15,45,74,.5)`).

### Named Rules
**The Soft Lift Rule.** Las sombras siempre tienen spread negativo y tinte marino: elevan sin dibujar borde. Ninguna sombra dura ni desplazada.

## Shapes

Esquinas muy redondeadas en tres escalones: 32px para los bloques de sección (portada, turnos, horario), 24px para tarjetas y fotos dentro de ellos, 14px para campos, filas de horario y botones de la barra. Todo lo chico e interactivo o informativo (botones, chips, obras sociales, estado, "Hoy", pie de foto, logo del pie) es píldora de 999px. Las fotos siempre se recortan con overflow oculto al radio de su contenedor. Bordes finos de 1.5px en celeste para tarjetas blancas y en gris campo para controles.

## Components

### Buttons
Firmes y amables: píldoras de 50px de alto, peso 700, ícono SVG de 21px opcional.
- **Shape:** píldora (999px); grande 56px de alto en la consulta de portada.
- **Primary:** azul con texto blanco y halo azul debajo; hover azul hundido; active baja 1px.
- **Claro:** blanco con texto marino, para usar sobre marino; hover celeste.
- **Borde claro:** contorno blanco al 70% con texto blanco sobre marino; hover se rellena de blanco con texto marino.
- **Focus:** contorno azul de 3px a 3px de distancia; blanco dentro de bloques marinos y el pie.

### Chips
- **Style:** píldoras de 44px de alto, fondo blanco, borde 1.5px gris campo, texto tinta 600.
- **State:** hover borde marino; seleccionado relleno marino con texto blanco. Son radios nativos ocultos sobre la etiqueta.
- **Obras sociales:** píldoras informativas, no interactivas, con borde celeste y texto marino 700.

### Cards / Containers
- **Corner Style:** 32px los bloques de sección, 24px las tarjetas.
- **Background:** celeste (portada), blanco con borde celeste (turnos, lista de servicios), marino (horario, encargo con foto arriba).
- **Shadow Strategy:** sombra solo en la tarjeta que flota sobre otra superficie (ver Elevation).
- **Border:** 1.5px celeste-2 en tarjetas blancas; sin borde en bloques de color.
- **Internal Padding:** 28px; 56px en bloques de sección en escritorio.

### Inputs / Fields
- **Style:** fondo blanco, borde 1.5px gris campo, radio 14px, padding 12 por 15px; etiqueta arriba en 800 marino.
- **Focus:** borde azul más halo de 4px azul al 20%; hover borde marino.
- **Error:** borde rojo con halo rojo al 15% y mensaje rojo 700 debajo.

### Navigation
- **Encabezado:** blanco al 96%, logo a la izquierda, enlaces 600 en tinta suave (hover marino), CTA de WhatsApp en botón primario compacto (44px).
- **Barra móvil:** tres botones de 54px con radio 14px, ícono arriba y texto 0.82rem; el primero (WhatsApp) azul, los otros celeste con texto marino.

### Estado en vivo (signature)
Píldora blanca con sombra suave arriba del H1: punto de 10px y palabra en 800 del color de estado (verde, ámbar o rojo) más el detalle en tinta. Entra con un leve ascenso de 6px; sin animación con movimiento reducido.

### Horario
Lista de días sobre marino con filas de radio 14px; el día de hoy se resalta con blanco al 12% y una píldora "Hoy" blanca con texto marino. Horas a la derecha en cifras tabulares; en menos de 520px se apilan.

## Do's and Don'ts

### Do:
- **Do** usar azul (#1a5f9e) con texto blanco para toda acción primaria, y botón blanco con texto marino cuando la acción vive sobre marino.
- **Do** agrupar cada tarea en un bloque redondeado (32px sección, 24px tarjeta) sobre blanco, celeste o marino.
- **Do** recortar las fotos con la esquina de su contenedor y mostrar el frente real del local tal cual.
- **Do** mantener una sola familia, Manrope, con títulos en 800 y tracking negativo.
- **Do** escribir en voseo rioplatense, directo y de servicio ("Preguntá antes de venir", "Consultá tu envío").
- **Do** respetar 44px de área mínima táctil y el foco visible de 3px.

### Don't:
- **Don't** usar el rojo fuera de "cerrado" y errores.
- **Don't** sumar recursos lúdicos: vinilos, ilustraciones infantiles, colores de vidriera o el mundo verde azulado y amarillo descartado.
- **Don't** poner antetítulos, versalitas espaciadas o una segunda familia tipográfica.
- **Don't** usar sombras duras, negras o desplazadas; solo las difusas teñidas de marino.
- **Don't** inventar métricas, testimonios o sellos de confianza.
