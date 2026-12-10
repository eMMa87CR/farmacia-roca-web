# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Principal: gente que todavía no conoce Farmacia Roca y la encuentra buscando una farmacia en Comodoro Rivadavia (por ejemplo, en Google). Necesita entender rápido qué ofrece, si le sirve (obra social, envío a su zona, controles) y cómo contactarla.

Secundario: clientes del barrio (Pueyrredón, Roca, 9 de Julio) que quieren resolver una consulta antes de ir a la farmacia.

## Product Purpose

Sitio de una página de Farmacia Roca (Avda. Polonia 324, Comodoro Rivadavia, Chubut). Su objetivo es que el visitante escriba por WhatsApp: consultar disponibilidad, recetas, cobertura de obra social, pedir envío o pedir turno para un control. El éxito es una conversación de WhatsApp iniciada desde el sitio.

## Positioning

Atención personal de barrio: te responde por WhatsApp el mismo equipo que te atiende en el mostrador.

## Operating Context

- Todo contacto termina en WhatsApp (297 621-1211). Los formularios de Contacto y Agendar arman el texto y abren WhatsApp; no envían ni guardan datos.
- Turnos de control de presión y glucemia: se piden por WhatsApp y quedan firmes cuando la farmacia responde.
- Horarios: lunes a viernes 9 a 12 y 15 a 20 hs; sábados 9 a 15 hs; domingos cerrado. Se responde en horario de atención.
- Envíos a domicilio en Pueyrredón, Roca y 9 de Julio.

## Capabilities and Constraints

- Obras sociales: OSDE, Swiss Medical, Galeno, Medifé, OSDIPP, ADOS, SEROS. La cobertura depende del plan y la receta.
- Por WhatsApp se informa disponibilidad, precios y cobertura; no se indican tratamientos (eso corresponde al médico o al farmacéutico en el mostrador).
- Implementación actual: HTML, CSS y JS sin build ni dependencias, pensada para Hostinger o hosting estático. Datos de la farmacia en `lib/manifest.js`. La persona indicó que no hay restricciones fijas: stack, logo y tipografía pueden cambiar si hace falta.
- Espacios reservados `<!-- FORMULARIO -->`, `<!-- CALENDARIO -->`, `<!-- WHATSAPP -->` y `<!-- CHAT -->` en `index.html`: no modificar su texto.
- Pendiente: director técnico y matrícula (marcador visible en el footer), dominio, hosting y Google Business Profile.

## Brand Commitments

Ninguno fijo, confirmado por la persona. Existen: nombre "Farmacia Roca", logo azul (`assets/img/logo.webp`, `assets/img/Logo Farmacia Azul.png`), voz en español rioplatense con voseo, directa y cercana.

## Evidence on Hand

- Fotos reales de la fachada: `assets/img/frente-dia.webp`, `fachada-dia.webp`, `fachada-noche.webp`, `foto frente.jpg`.
- Gráficas existentes: horarios, obras sociales, envíos (`assets/img/`).
- Sitio anterior archivado en `anterior/` (no enlazado).
- No hay testimonios, reseñas, cifras de clientes ni años de trayectoria confirmados: no inventarlos.

## Product Principles

1. Cada sección lleva a escribir por WhatsApp; no hay otro canal de conversión.
2. Quien no conoce la farmacia tiene que entender en segundos dónde está, qué cubre y cuándo atiende.
3. Información concreta y verificable (dirección, horarios, obras sociales, zonas) antes que promesas.
4. Nunca dar consejo médico: informar disponibilidad y cobertura, derivar indicaciones al profesional.
