(function () {
  "use strict";
  // Datos de la farmacia: fuente única para los scripts (estado abierto/cerrado,
  // turnos de controles). El HTML repite estos mismos datos para quien no tiene JS:
  // si cambia el horario, actualizar también el bloque «Horario de atención» de index.html.
  window.__BRAND__ = {
    nombre: "Farmacia Roca",
    direccion: "Avda. Polonia 324, Comodoro Rivadavia, Chubut",
    whatsapp: "542974326435",
    telefono: "+542974326435",
    correo: "farmaciaroca2014@gmail.com",
    mapa: "https://maps.app.goo.gl/M22SFPWch15vkdsz8",
    turnos: "https://farmaceuticoschubut.com.ar/farmacias-de-turno/",
    // Hora de Argentina (UTC-3, sin horario de verano).
    utcOffset: -3,
    // Tramos por día de la semana (0 = domingo). Cada tramo: [abre, cierra] en "HH:MM".
    horarios: {
      0: [],
      1: [["09:00", "12:30"], ["15:00", "20:00"]],
      2: [["09:00", "12:30"], ["15:00", "20:00"]],
      3: [["09:00", "12:30"], ["15:00", "20:00"]],
      4: [["09:00", "12:30"], ["15:00", "20:00"]],
      5: [["09:00", "12:30"], ["15:00", "20:00"]],
      6: [["09:30", "14:00"], ["17:00", "19:00"]]
    },
    obrasSociales: ["OSDE", "Swiss Medical", "Galeno", "Medifé", "OSDIPP", "ADOS", "SEROS"],
    zonasEnvio: ["Pueyrredón", "Roca", "9 de Julio"]
  };
})();
