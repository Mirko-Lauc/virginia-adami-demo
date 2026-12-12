/* =========================================================
   ESTÉTICA V.A · Datos de la página
   Todo lo que se cambia desde el panel (admin.html) sale de acá.
   En la demo, los cambios del panel se guardan en el navegador (js/store.js).
   ========================================================= */
window.VA_DEFAULT = {
  local: {
    wa: "5492920523672",
    waVisible: "2920 52-3672",
    direccion: "Dr. Baraja 227",
    ciudad: "Carmen de Patagones, Buenos Aires",
    comoLlegar: "Entre 7 de Marzo y Alsina. Tocá timbre, es planta baja.",
    email: "estetica.virginia.adami@gmail.com",
    instagram: "estetica_v.a",
    linkResena: "https://maps.google.com/?cid=5159012006389925065",
    googleUrl: "https://maps.google.com/?cid=5159012006389925065",
    googleNota: "5,0",
    googleTotal: 2,
    aviso: "Diciembre: piernas completas + cavado con 25% off. Reservá tu turno online.",
    // Cómo reservan las clientas desde la página: "whatsapp" (por ahora), "reservo" o "agendame".
    // Agendame sigue configurado en main.js (TURNOS) para cuando se pase.
    turnosModo: "whatsapp",
    reservo: "https://agendamiento.reservo.cl/mireservo/Estetica-V-A"
  },
  horarios: [
    { dias: "Lunes y miércoles", horas: "12:00 a 20:00 h", d: [1, 3] },
    { dias: "Martes, jueves y viernes", horas: "9:00 a 17:00 h", d: [2, 4, 5] },
    { dias: "Sábados", horas: "9:00 a 14:00 h", d: [6] },
    { dias: "Domingos", horas: "Cerrado", d: [0] }
  ],
  notaHorario: "",
  zonas: [
    { nombre: "Rostro", zonas: [{ n: "Rostro completo", p: 24000 }, { n: "Bozo y mentón", p: 19000 }] },
    { nombre: "Tronco", zonas: [{ n: "Axilas", p: 19000 }, { n: "Abdomen", p: 26000 }, { n: "Hombros", p: 18000 }, { n: "Espalda", p: 34000 }, { n: "Media espalda", p: 24000 }, { n: "Pecho", p: 28000 }] },
    { nombre: "Extremidades superiores", zonas: [{ n: "Brazo completo", p: 27000 }, { n: "Medio brazo", p: 18000 }] },
    { nombre: "Pelvis", zonas: [{ n: "Cavado completo", p: 28000 }, { n: "Cavado simple", p: 24000 }, { n: "Glúteos", p: 20000 }] },
    { nombre: "Extremidades inferiores", zonas: [{ n: "Media pierna alta", p: 32000 }, { n: "Media pierna baja", p: 28000 }, { n: "Piernas completas", p: 46000 }] },
    { nombre: "Zonas pequeñas", zonas: [{ n: "Manos", p: 15000 }, { n: "Pies", p: 15000 }, { n: "Bozo", p: 15000 }, { n: "Mentón", p: 15000 }, { n: "Tira de abdomen", p: 15000 }, { n: "Tira de cola", p: 15000 }, { n: "Nuca", p: 15000 }, { n: "Cuello", p: 15000 }, { n: "Mamas", p: 15000 }, { n: "Patillas", p: 15000 }] }
  ],
  // % de descuento según cuántas zonas se combinan en la misma sesión (5 = 5 o más)
  descuentos: { 2: 10, 3: 20, 4: 30, 5: 35 },
  efectivo: 10,
  // Precio de los tratamientos de piel (null = "Consultar")
  tratamientos: [
    { key: "cristal", nombre: "Cristal Skin", precio: 45000 },
    { key: "skincare", nombre: "Asesoramiento skin care", precio: null },
    { key: "consulta", nombre: "Consulta y evaluación", precio: null }
  ],
  promos: [
    { id: "pr1", titulo: "Piernas completas + cavado", texto: "25% off en la misma sesión, todo diciembre.", etiqueta: "25% off", hasta: "2026-12-31", activa: true },
    { id: "pr2", titulo: "Cristal Skin de a dos", texto: "Venís con una amiga y la segunda sesión tiene 20% off.", etiqueta: "2x", hasta: "2026-12-20", activa: true }
  ],
      cats: [
      { key: "todos", nombre: "Todos", desc: "Los productos Siluma que tengo en el centro. Tocá una categoría para ver solo lo que buscás." },
      { key: "limpieza", nombre: "Limpieza", desc: "El primer paso de toda rutina: limpiar y desmaquillar sin agredir la piel." },
      { key: "lociones", nombre: "Lociones", desc: "Brumas Be Happy para rostro y cuerpo: calman, reparan y protegen." },
      { key: "serums", nombre: "Serums", desc: "Activos concentrados para tratar lo que tu piel necesita." },
      { key: "renovadores", nombre: "Renovadores", desc: "Renuevan la piel, mejoran la textura y le devuelven la luminosidad." },
      { key: "cremas", nombre: "Cremas", desc: "Hidratación, reparación y firmeza para todos los días." },
      { key: "ojos", nombre: "Contorno de ojos", desc: "Para bolsas, ojeras y líneas de expresión." },
      { key: "especiales", nombre: "Fórmulas especiales", desc: "Para manchas, rojeces y piel grasa con tendencia acneica." },
      { key: "solar", nombre: "Protección solar", desc: "FPS 50+ para todos los días, también en invierno y durante los tratamientos." },
      { key: "cuerpo", nombre: "Cuerpo y labios", desc: "Cuidado para el cuerpo y los labios." }
    ],
  // Las dos líneas de la tienda. La segunda aparece en la página cuando tiene productos visibles.
  lineas: [
    { key: "siluma", nombre: "Siluma", sub: "Cosmética profesional para tu piel" },
    { key: "otros", nombre: "Óleos y productos de beauty", sub: "Línea Urucum y beauty" }
  ],
  catsOtros: [
    { key: "todos", nombre: "Todos", desc: "Óleos de la línea Urucum y productos de beauty que tengo en el centro." },
    { key: "urucum", nombre: "Línea Urucum", desc: "Los óleos y productos de la línea Urucum." },
    { key: "beauty", nombre: "Beauty", desc: "Esponjas, accesorios y productos de beauty para tu rutina." }
  ],
  // Solo para la vista de prueba (?tienda=a) mientras la segunda línea no tenga productos propios.
  ejemplosOtros: [
    { id: "ej-oleo-1", linea: "otros", img: "img/otros/ejemplo-urucum.jpg", visible: true, stock: true, nombre: "Óleo Urucum (ejemplo)", tipo: "Línea Urucum", cats: ["urucum"], precio: 0, txt: "Acá va el nombre, la foto y la descripción de cada producto de la línea nueva." },
    { id: "ej-oleo-2", linea: "otros", img: "img/otros/ejemplo-urucum.jpg", visible: true, stock: true, nombre: "Óleo corporal Urucum (ejemplo)", tipo: "Línea Urucum", cats: ["urucum"], precio: 0, txt: "Los productos los cargás vos desde el panel, con su foto, precio y stock." },
    { id: "ej-beauty-1", linea: "otros", img: "img/otros/ejemplo-beauty.jpg", visible: true, stock: true, nombre: "Esponja (ejemplo)", tipo: "Beauty", cats: ["beauty"], precio: 0, txt: "Ejemplo de producto de beauty. Si no ponés precio, dice «Consultar precio»." },
    { id: "ej-beauty-2", linea: "otros", img: "img/otros/ejemplo-beauty.jpg", visible: true, stock: true, nombre: "Accesorio de beauty (ejemplo)", tipo: "Beauty", cats: ["beauty"], precio: 0, txt: "Ejemplo de producto de beauty para tu rutina en casa." }
  ],
      productos: [
      { id: "agua-micelar", img: "img/siluma/agua-micelar.jpg", visible: true, stock: true, nombre: "Agua micelar", tipo: "Limpieza · Rostro", cats: ["limpieza"], precio: 26000, txt: "Limpia y desmaquilla en un solo paso, con aceite de almendras. Apta para todo tipo de piel, incluso sensible." },
      { id: "leche-limpieza", img: "img/siluma/leche-limpieza.jpg", visible: true, stock: true, nombre: "Leche de limpieza", tipo: "Limpieza · Rostro", cats: ["limpieza"], precio: 26800, txt: "Emulsión cremosa que retira impurezas sin frotar ni resecar. Para piel normal, seca o sensibilizada." },
      { id: "gel-limpieza", img: "img/siluma/gel-limpieza.jpg", visible: true, stock: true, nombre: "Gel de limpieza", tipo: "Limpieza · Rostro", cats: ["limpieza"], precio: 28700, txt: "Limpieza fresca y profunda con hamamelis, que respeta el pH. Ideal para piel mixta, grasa o sensible." },
      { id: "locion-antioxidante", img: "img/siluma/locion-antioxidante.jpg", visible: true, stock: true, nombre: "Loción antioxidante Be Happy", tipo: "Bruma · Rostro y cuerpo", cats: ["lociones"], precio: 37500, txt: "Con niacinamida y granada: revitaliza y protege la piel del estrés ambiental y la polución." },
      { id: "locion-reparadora", img: "img/siluma/locion-reparadora.jpg", visible: true, stock: true, nombre: "Loción reparadora Be Happy", tipo: "Bruma · Rostro y cuerpo", cats: ["lociones"], precio: 40100, txt: "Con centella asiática y pantenol: descongestiona, calma las rojeces y repara." },
      { id: "soothing-serum", img: "img/siluma/soothing-serum.jpg", visible: true, stock: true, nombre: "Soothing Bio Serum", tipo: "Serum descongestivo · Rostro", cats: ["serums"], precio: 44100, txt: "Protege, restaura e hidrata. Equilibra la microbiota y fortalece las defensas de la piel sensible." },
      { id: "serum-antioxidante", img: "img/siluma/serum-antioxidante.jpg", visible: true, stock: true, nombre: "Serum antioxidante", tipo: "Serum · Rostro", cats: ["serums"], precio: 52400, txt: "Potente efecto antioxidante que ayuda a prevenir y corregir los signos del fotoenvejecimiento." },
      { id: "serum-pha", img: "img/siluma/serum-pha.jpg", visible: true, stock: true, nombre: "Serum renovador PHA", tipo: "Gluconolactona 10% · Rostro", cats: ["serums", "renovadores"], precio: 45300, txt: "Mejora la textura y da luminosidad. Previene el fotoenvejecimiento e hidrata en profundidad." },
      { id: "serum-mandelico", img: "img/siluma/serum-mandelico.jpg", visible: true, stock: true, nombre: "Serum renovador iluminador mandélico", tipo: "Ácido mandélico 10% · Rostro", cats: ["serums", "renovadores"], precio: 46200, txt: "Renueva la piel para reducir líneas finas, manchas y poros dilatados. Bien tolerado." },
      { id: "serum-duo", img: "img/siluma/serum-duo.jpg", visible: true, stock: true, nombre: "Serum dúo renovador", tipo: "Rostro y cuerpo", cats: ["renovadores"], precio: 44100, txt: "Con alfa y beta hidroxiácidos: renueva, purifica e hidrata. Reduce imperfecciones en piel seborreica." },
      { id: "crema-reparadora", img: "img/siluma/crema-reparadora.jpg", visible: true, stock: true, nombre: "Crema reparadora sedificada", tipo: "Crema-gel · Línea Sensitive", cats: ["cremas"], precio: 48000, txt: "Fresca y ultra liviana: calma, repara y atenúa el enrojecimiento. Ideal después del sol o de tratamientos." },
      { id: "crema-ultra", img: "img/siluma/crema-ultra.jpg", visible: true, stock: true, nombre: "Crema ultra hidratante", tipo: "Hidratante energizante · Rostro", cats: ["cremas"], precio: 50300, txt: "Hidratación duradera que aumenta las reservas de agua de la piel. Hipoalergénica, libre de parabenos." },
      { id: "crema-reafirmante", img: "img/siluma/crema-reafirmante.jpg", visible: true, stock: true, nombre: "Crema reafirmante avanzada", tipo: "Reafirmante · Rostro", cats: ["cremas"], precio: 55700, txt: "Reafirma y atenúa arrugas, reorganiza el colágeno e hidrata en profundidad. Hipoalergénica." },
      { id: "ojos-ultra-360", img: "img/siluma/ojos-ultra-360.jpg", visible: true, stock: true, nombre: "Contorno de ojos Ultra 360", tipo: "Contorno de ojos", cats: ["ojos"], precio: 45700, txt: "Péptido de efecto lifting, árnica y castaño de Indias: descongestiona bolsas y atenúa ojeras." },
      { id: "ojos-well-age", img: "img/siluma/ojos-well-age.jpg", visible: true, stock: true, nombre: "Contorno de ojos Well Age", tipo: "Reafirmante · Contorno de ojos", cats: ["ojos"], precio: 46100, txt: "Para piel madura: efecto tensor sobre líneas de expresión, más elasticidad y una mirada revitalizada." },
      { id: "acne-balance", img: "img/siluma/acne-balance.jpg", visible: true, stock: true, nombre: "Acne Balance", tipo: "Crema gel seborreguladora", cats: ["especiales"], precio: 51800, txt: "Regula el sebo y reduce imperfecciones en piel grasa para prevenir nuevos brotes." },
      { id: "lumiskin", img: "img/siluma/lumiskin.jpg", visible: true, stock: true, nombre: "Lumiskin", tipo: "Emulsión despigmentante · Rostro", cats: ["especiales"], precio: 53000, txt: "Aclara y previene las manchas poco a poco, para un tono más parejo y luminoso." },
      { id: "redness-control", img: "img/siluma/redness-control.jpg", visible: true, stock: true, nombre: "Redness Control", tipo: "Emulsión para rojeces · Rostro", cats: ["especiales"], precio: 57300, txt: "Atenúa el enrojecimiento, hidrata, suaviza y ayuda a restaurar la barrera protectora." },
      { id: "fps-color", img: "img/siluma/fps-color.jpg", visible: true, stock: true, nombre: "Protector solar FPS 50+ Color", tipo: "Con color · Rostro", cats: ["solar"], precio: 49600, txt: "Protege del sol y unifica el tono, adaptándose a cualquier fototipo. Emulsión liviana." },
      { id: "fps-luz-azul", img: "img/siluma/fps-luz-azul.jpg", visible: true, stock: true, nombre: "Protector solar FPS 50+ Luz Azul", tipo: "UVB/UVA · Rostro", cats: ["solar"], precio: 50300, txt: "Protege de los rayos UV y de la luz azul de las pantallas. Hipoalergénico." },
      { id: "fps-spray", img: "img/siluma/fps-spray.jpg", visible: true, stock: true, nombre: "Protector solar FPS 50+ Spray", tipo: "Spray resistente al agua · Rostro", cats: ["solar"], precio: 50700, txt: "Emulsión fluida en spray, práctica para reaplicar. Protege de los rayos UV y la luz azul." },
      { id: "crema-corporal", img: "img/siluma/crema-corporal.jpg", visible: true, stock: true, nombre: "Crema hidratante corporal", tipo: "Hidratante y emoliente · Cuerpo", cats: ["cuerpo", "cremas"], precio: 44100, txt: "Hidratación duradera y extrema suavidad para la piel del cuerpo. Sin parabenos ni fragancia." },
      { id: "cera-labial", img: "img/siluma/cera-labial.jpg", visible: true, stock: true, nombre: "Cera labial reparadora", tipo: "Labios", cats: ["cuerpo"], precio: 23200, txt: "Ceras y mantecas vegetales que reparan, suavizan e hidratan los labios en forma duradera." },
      {"id": "retinol", "img": "img/siluma/sin-foto.jpg", "visible": true, "stock": true, "nombre": "Retinol", "tipo": "Renovador · Rostro", "cats": ["serums", "renovadores"], "precio": 51600, "txt": "Con retinol, la vitamina A que renueva la piel: mejora la textura y atenúa líneas finas y manchas."},
      {"id": "retinal-plus", "img": "img/siluma/sin-foto.jpg", "visible": true, "stock": true, "nombre": "Retinal Plus", "tipo": "Renovador · Rostro", "cats": ["serums", "renovadores"], "precio": 54000, "txt": "Con retinal, una forma de vitamina A de acción más rápida: renueva la piel y mejora su firmeza y textura."},
      {"id": "azelaic", "img": "img/siluma/sin-foto.jpg", "visible": true, "stock": true, "nombre": "Azelaic", "tipo": "Ácido azelaico · Rostro", "cats": ["especiales"], "precio": 58000, "txt": "Con ácido azelaico: ayuda con las rojeces, las manchas y las imperfecciones de la piel grasa o sensible."},
      {"id": "serum-radiance", "img": "img/siluma/sin-foto.jpg", "visible": true, "stock": true, "nombre": "Serum Radiance", "tipo": "Serum iluminador · Rostro", "cats": ["serums"], "precio": 51600, "txt": "Serum iluminador para una piel más luminosa y un tono más parejo."}
    ],
  pedidos: [
    { id: "P-0002", cliente: "Carolina Ruiz", tel: "2920 000102", fecha: "2026-12-01T18:40:00", estado: "Nuevo",
      items: [{ id: "crema-reparadora", nombre: "Crema reparadora sedificada", qty: 1, precio: 48000 }, { id: "fps-color", nombre: "Protector solar FPS 50+ Color", qty: 1, precio: 49600 }] },
    { id: "P-0001", cliente: "Laura Gómez", tel: "2920 000101", fecha: "2026-11-30T11:15:00", estado: "Listo para retirar",
      items: [{ id: "agua-micelar", nombre: "Agua micelar", qty: 1, precio: 26000 }, { id: "gel-limpieza", nombre: "Gel de limpieza", qty: 1, precio: 28700 }] }
  ],
  solicitudes: [],
  // Links de sus reels de Instagram (hasta 4 se ven en Novedades). Se cargan desde el panel.
  reels: [
    "https://www.instagram.com/reel/Dcn6rKXOj5d/",
    "https://www.instagram.com/reel/Df5gw8PhSWZ/"
  ],
  // Reseñas de su Perfil de Google (copiadas a mano desde Google Maps)
  resenas: [
    { id: "r1", autor: "Ivana A.", estrellas: 5, fecha: "Marzo 2026", visible: true, texto: "Excelente atención y confort!! El espacio es muy íntimo, las chicas son muy amables y dan seguridad." },
    { id: "r2", autor: "Marina B.", estrellas: 5, fecha: "Junio 2026", visible: true, texto: "" }
  ],
  // La pregunta de los descuentos se arma sola con los precios (no va acá)
  preguntas: [
    {"p": "¿Duele la depilación láser?", "r": "La mayoría siente un leve calor o pequeños pinchazos. El equipo tiene sistema de enfriamiento, así que es muy tolerable. En la primera sesión probamos cómo lo sentís."},
    {"p": "¿Cuántas sesiones voy a necesitar?", "r": "Depende de cada piel, del tipo de vello y de la zona a tratar. En la evaluación vemos tu caso y te damos una cantidad aproximada. Es un tratamiento progresivo: los resultados se notan desde la primera sesión."},
    {"p": "¿Cada cuánto tengo que ir?", "r": "Al comienzo, las sesiones se realizan cada 35 a 40 días. A medida que el vello va saliendo menos, los intervalos se alargan cada vez más. Acompañamos la evolución de cada caso y ajustamos el ritmo de las sesiones de forma personalizada."},
    {"p": "¿Sirve para mi tipo de piel?", "r": "Sí. El Crystal 3D Plus combina tres longitudes de onda, así que se adapta a distintos fototipos de piel y grosores de vello."},
    {"p": "¿Es también para hombres?", "r": "Sí, la depilación láser es para todas las personas, sin importar su género. Trabajamos con una única lista de precios y adaptamos el tratamiento a cada piel, a cada tipo de vello y a cada zona."},
    {"p": "¿Sirve para el vello encarnado o la foliculitis?", "r": "Sí. Al trabajar sobre el folículo, el láser reduce el vello y con eso disminuyen los vellos encarnados y la irritación. Por eso es una opción ideal para quienes tienen foliculitis."},
    {"p": "Ya hice sesiones en otro centro, ¿puedo seguir acá?", "r": "Sí. En la evaluación revisamos tu historial: las sesiones que ya hiciste, cómo respondió tu piel y cómo viene la evolución del vello. Con esa información armamos un plan para continuar de forma segura y a tu medida."},
    {"p": "¿Qué tengo que hacer antes de la sesión?", "r": "Venir con la zona rasurada con maquinita (no con cera ni pinza), sin cremas ni perfumes."},
    {"p": "¿Se puede hacer en verano?", "r": "Sí. Podés tomar sol, siempre con protección solar. Se puede trabajar sobre piel bronceada, pero no sobre piel enrojecida."},
    {"p": "¿Qué pasa si cancelo tarde o falto?", "r": "Podés cancelar o cambiar tu turno hasta 48 h antes. Si faltás o cancelás fuera de ese tiempo, para reprogramar tu turno vas a tener que abonar la sesión antes. Así cuidamos la agenda y el tiempo de cada paciente."}
  ]
};
