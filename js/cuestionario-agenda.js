/* Cuestionario de Virginia para dejar Agendame (agenda y fichas) a su medida.
   Usa el mismo motor que cuestionario.js: esto solo define las preguntas. */
window.CUEST = {
  key: "va-cuestionario-agenda-v1",
  titulo: "Mi agenda y mis fichas · Virginia Adami",
  otroSiempre: true,
  pasos: [
    /* ================= PARTE 1: LA AGENDA ================= */
    { t: "Agenda · Cuánto dura cada zona", i: "Con tus tiempos reales, cada turno dura lo justo y te entran más turnos por día. Poné los minutos de cada zona hecha sola. Lo que no sepas, dejalo vacío.", q: [
      { id: "t_zonas", tipo: "min", t: "Láser: minutos de cada zona sola", items: ["Rostro completo", "Bozo y mentón", "Axilas", "Abdomen", "Hombros", "Espalda", "Media espalda", "Pecho", "Brazo completo", "Medio brazo", "Cavado completo", "Cavado simple", "Glúteos", "Media pierna alta", "Media pierna baja", "Piernas completas", "Una zona pequeña (manos, pies, bozo, mentón, tiras, nuca, cuello, mamas o patillas)"] },
      { id: "t_otros", tipo: "min", t: "Los otros tratamientos", items: ["Cristal Skin", "Asesoramiento skin care", "Consulta y evaluación"] },
      { id: "t_varia", tipo: "radio", t: "¿El tiempo cambia según la clienta?", o: ["No, siempre tarda lo mismo", "La primera sesión tarda más", "En hombres o con mucho vello tarda más"], otroT: "Contame cuándo cambia" }
    ]},
    { t: "Agenda · Tus combos", i: "Cuando se hacen varias zonas juntas se tarda menos que sumándolas: 2 zonas chicas de 10 minutos juntas tardan 15, no 20. Cargá los combos que más hacés con lo que tardan juntos. Así esos minutos que sobran quedan libres para otro turno.", q: [
      { id: "combos", tipo: "filas", t: "Tus combos y cuánto tardan juntos", h: "Cambiá los de ejemplo, borralos con la × o sumá los tuyos.", cols: ["Zonas del combo", "Min"], add: "Agregar otro combo",
        ej: [["2 zonas pequeñas"], ["3 zonas pequeñas"], ["Bozo + mentón"], ["Axilas + cavado"], ["Piernas completas + cavado"], ["Piernas completas + cavado + axilas"]] },
      { id: "combo_resto", tipo: "radio", t: "Si una clienta pide una combinación que no está en tu lista, ¿cómo calculamos el tiempo?", o: ["Sumar los minutos de cada zona", "Sumar y restar unos minutos por cada zona de más", "Que me avise y lo pongo yo"] },
      { id: "combo_precio", tipo: "radio", t: "Los combos, ¿llevan nombre y precio propio?", o: ["No: solo cambia el tiempo, el precio sale de la calculadora", "Sí, como una promo (por ejemplo \"Combo verano\")"] }
    ]},
    { t: "Agenda · Cambiar un turno rápido", i: "Para cuando un turno de 30 minutos se termina haciendo en 20 y querés usar esos 10 minutos para otra clienta, o cuando tenés que mover un turno.", q: [
      { id: "c_dura", tipo: "radio", t: "¿Cómo te gustaría cambiar lo que dura un turno?", o: ["Tocar el turno y elegir la duración (10, 15, 20, 30…)", "Con botones − y + de a 5 minutos", "Arrastrando el borde del turno en la agenda"] },
      { id: "c_hora", tipo: "radio", t: "¿Y para cambiarle la hora?", o: ["Arrastrar el turno a otro horario", "Tocar el turno y elegir la nueva hora", "Las dos formas"] },
      { id: "c_libre", tipo: "radio", t: "Los minutos que se liberan", o: ["Que queden libres en mi agenda y en el link de turnos", "Que queden libres solo para mí: los doy yo a mano"] },
      { id: "c_aviso", tipo: "radio", t: "Si cambiás la hora de un turno, ¿le avisamos a la clienta?", o: ["Sí, con un WhatsApp listo para mandar", "Sí, que le llegue solo", "No, le aviso yo"] }
    ]},
    { t: "Agenda · Cómo se ve tu día", i: "Como la agenda que usás hoy: cada turno ocupa el alto de lo que dura, así ves los huecos de un vistazo. Este es un ejemplo, con líneas cada 10 minutos.", q: [
      { id: "mock_dia", tipo: "html", html:
        '<div class="mock" aria-label="Ejemplo de agenda del día con turnos de distintos tamaños">' +
        '<div class="mock__h"><b>Martes 13</b><span>9:00 a 10:30</span></div><div class="mock__grid">' +
        '<span class="mock__t" style="--r:1">9:00</span><span class="mock__t" style="--r:4">9:30</span><span class="mock__t" style="--r:7">10:00</span>' +
        '<div class="mock__b st-ok" style="--r:1;--s:1"><b>9:00 · Laura</b> Bozo · 10 min</div>' +
        '<div class="mock__b st-ok" style="--r:2;--s:2"><b>9:10 · Sofía</b> Axilas + cavado · 20 min</div>' +
        '<div class="mock__b st-pend" style="--r:4;--s:4"><b>9:30 · Carla</b> Piernas completas · 40 min</div>' +
        '<div class="mock__b st-free" style="--r:8;--s:2">10:10 · Libre 20 min</div>' +
        '</div></div>' },
      { id: "grilla", tipo: "radio", t: "¿Cada cuántos minutos querés las líneas de la agenda?", h: "También son los horarios en que se puede empezar un turno.", o: ["Cada 5 minutos", "Cada 10 minutos", "Cada 15 minutos"] },
      { id: "bloques", tipo: "radio", t: "Los turnos en la agenda", o: ["Con el tamaño de lo que duran, como en el ejemplo", "En lista, uno abajo del otro"] },
      { id: "vistas", tipo: "check", t: "¿Qué vistas usás?", o: ["Día", "Semana", "Mes"] },
      { id: "donde", tipo: "check", t: "¿Dónde mirás la agenda?", o: ["Celular", "Compu", "Tablet"] },
      { id: "en_turno", tipo: "check", t: "En cada turno, ¿qué querés ver sin abrirlo?", o: ["Nombre", "Zonas", "Técnica que atiende", "Si confirmó", "Si es clienta nueva", "Si tiene algo a tener en cuenta (medicación, alergias)", "Si pagó o debe"] },
      { id: "agenda_hoy", tipo: "area", t: "¿Qué es lo que más te sirve de la agenda que usás hoy?", h: "Si podés, mandame una captura por WhatsApp, sin datos de clientas." }
    ]},
    { t: "Agenda · Un color para cada estado", i: "Para ver de un vistazo cómo viene el día: quién confirmó, quién vino, quién faltó.", q: [
      { id: "mock_col", tipo: "html", html:
        '<div class="leyenda">' +
        '<span class="mock__b st-pend">Reservado, sin confirmar</span><span class="mock__b st-ok">Confirmado</span>' +
        '<span class="mock__b st-vino">Asistió</span><span class="mock__b st-falto">Faltó</span><span class="mock__b st-cancel">Canceló</span>' +
        '</div>' },
      { id: "estados", tipo: "check", t: "¿Qué estados querés distinguir?", o: ["Reservado, sin confirmar", "Confirmado", "Asistió", "Faltó", "Canceló", "Llegó tarde", "Pagado", "Debe"] },
      { id: "colores", tipo: "radio", t: "Los colores", o: ["Me gustan los del ejemplo", "Con los colores de mi marca", "Los elijo yo"], otroT: "¿Qué colores te gustan?" },
      { id: "cancelados", tipo: "radio", t: "Los turnos cancelados", o: ["Que se vean tachados y el horario quede libre", "Que desaparezcan de la agenda", "Que queden en una lista aparte"] }
    ]},
    { t: "Agenda · Mensajes a tus clientas", i: "Cada mensaje lleva el link de su turno, para que confirme o cancele con un toque. Algunos van a salir solos cuando WhatsApp habilite tu cuenta; mientras tanto salen con un toque desde tu celular.", q: [
      { id: "msgs", tipo: "check", t: "¿Qué mensajes querés que reciban?", o: ["Al reservar: día, hora, dirección y cómo venir", "Recordatorio con los botones Confirmo / Cancelo", "Link para cambiar el turno sola", "Después de la sesión: los cuidados", "Cuando le toca la próxima sesión"] },
      { id: "rec_cuando", tipo: "radio", t: "El recordatorio, ¿cuándo?", o: ["48 h antes", "24 h antes", "El mismo día a la mañana", "24 h antes y el mismo día"] },
      { id: "cancela", tipo: "radio", t: "Si la clienta cancela desde el link", o: ["El horario queda libre solo y me llega un aviso", "Me avisa y yo decido"] },
      { id: "no_conf", tipo: "radio", t: "Si no confirma", o: ["Que me avise para escribirle", "Mandarle un segundo recordatorio", "Nada, el turno sigue igual"] },
      { id: "limite", tipo: "radio", t: "¿Hasta cuándo puede cancelar o cambiar el turno sola?", o: ["48 h antes, como ahora", "24 h antes", "12 h antes"] },
      { id: "previo", tipo: "area", t: "¿Qué les decís siempre antes del turno?", h: "Por ejemplo: venir rasurada, sin cremas, no tomar sol. Lo sumamos al mensaje." }
    ]},
    { t: "Agenda · Tu resumen del día", i: "Para que sepas cómo viene el día sin tener que entrar al panel.", q: [
      { id: "res_como", tipo: "check", t: "¿Cómo te gustaría recibirlo?", o: ["Un WhatsApp con el resumen", "Una notificación en el celular", "Un mail", "Prefiero mirarlo yo en el panel"] },
      { id: "res_hora", tipo: "radio", t: "¿Cuándo?", o: ["La noche anterior", "A la mañana temprano", "Las dos"] },
      { id: "res_que", tipo: "check", t: "¿Qué tiene que decir?", o: ["Los turnos del día, con hora y zonas", "Quién confirmó y quién no", "Los huecos libres", "Las clientas nuevas", "A quién le toca volver", "Los cumpleaños"] },
      { id: "res_ya", tipo: "check", t: "¿De qué te avisamos en el momento?", o: ["Turno nuevo", "Cancelación", "Confirmación", "Cambio de horario"] }
    ]},
    { t: "Agenda · Otras ideas", i: "Cosas que se le pueden sumar a tu agenda. Marcá cada una: lo que elijas \"Sí, ya\" lo vemos primero.", q: [
      { id: "ideas", tipo: "prioridad", t: "¿Qué te gustaría sumar?", items: [
        ["zonas_link", "Elegir las zonas al reservar", "La clienta marca sus zonas en el link y el turno dura lo justo, con tus combos."],
        ["proxima", "Reservar la próxima sesión con un toque", "Al terminar, le das el turno siguiente a los días que corresponde."],
        ["espera", "Lista de espera", "Si se libera un horario, se le avisa a la primera que estaba esperando."],
        ["pausa", "Unos minutos entre turnos", "Para limpiar y preparar el equipo, sin sumarlos al tratamiento."],
        ["dos", "Dos turnos a la misma hora", "Si atienden dos técnicas al mismo tiempo o hay dos equipos."],
        ["tecnica", "Agenda por técnica", "Que cada una vea sus turnos y elegir quién atiende."],
        ["sena", "Seña para reservar", "Por Mercado Pago, directo a tu cuenta."],
        ["cumple", "Saludo de cumpleaños", "Un WhatsApp listo con un regalo o descuento."]
      ]},
      { id: "agenda_otra", tipo: "area", t: "¿Se te ocurre otra cosa para tu agenda?" },
      { id: "reservo", tipo: "area", t: "¿Qué tiene Reservo que no querés perder?" }
    ]},

    /* ================= PARTE 2: LAS FICHAS ================= */
    { t: "Fichas · Los datos de la clienta", i: "Esta es tu ficha de papel. La pasamos a tu Agendame y la mejoramos: queda unida a los turnos, en privado y sin papeles. Lo que ya tiene tu ficha viene marcado: destildá lo que no uses y sumá lo que quieras.", q: [
      { id: "ficha_img", tipo: "html", html: '<figure class="ficha"><img src="img/ficha-papel.webp" alt="Tu ficha de papel de depilación láser" width="700" height="404" loading="lazy"><figcaption>Tu ficha de hoy</figcaption></figure>' },
      { id: "f_datos", tipo: "check", t: "Datos de la clienta (se cargan una sola vez)",
        def: ["Nombre y apellido", "DNI", "Teléfono", "Medicación", "Fototipo", "Sesiones previas en otro centro", "Observaciones"],
        o: ["Nombre y apellido", "DNI", "Teléfono", "Medicación", "Fototipo", "Sesiones previas en otro centro", "Observaciones", "Fecha de nacimiento", "Mail", "Cómo nos conoció", "Tipo de piel", "Color y grosor del vello", "Alergias", "Enfermedades de la piel", "Embarazo o lactancia", "Tatuajes o lunares en la zona", "Sol o autobronceante en los últimos días", "Cremas que usa (ácidos, retinoides)", "Consentimiento firmado"] },
      { id: "f_fototipo", tipo: "radio", t: "El fototipo", o: ["De I a V, como en mi ficha", "De I a VI"] },
      { id: "f_alerta", tipo: "radio", t: "Lo importante (medicación, alergias, embarazo)", o: ["Arriba de todo y resaltado", "Que me salga un aviso al abrir el turno", "Las dos"] }
    ]},
    { t: "Fichas · Cada sesión", i: "Tu ficha anota en cada sesión: fecha, zona, número de sesión, potencia, valor, valor en efectivo y técnica. Ahora lo podemos hacer más rápido: lo que se puede calcular, sale solo.", q: [
      { id: "f_sesion", tipo: "check", t: "Lo que se anota en cada sesión",
        def: ["Fecha", "Zona", "N° de sesión", "Potencia", "Valor", "Valor en efectivo", "Técnica"],
        o: ["Fecha", "Zona", "N° de sesión", "Potencia", "Valor", "Valor en efectivo", "Técnica", "Otros parámetros (fluencia, spot, pulso)", "Cómo lo sintió la clienta", "Reacción después de la sesión", "Fotos de la zona", "Productos que le recomendé", "Fecha de la próxima sesión", "Si pagó o debe"] },
      { id: "f_nro", tipo: "radio", t: "El número de sesión", o: ["Que se cuente solo, por zona", "Lo pongo yo"] },
      { id: "f_valor", tipo: "radio", t: "El valor y el valor en efectivo", o: ["Que se calculen solos con tus precios y el 10% en efectivo", "Los pongo yo a mano", "Que se anote solo lo que pagó y cómo"] },
      { id: "f_potencia", tipo: "radio", t: "La potencia", o: ["Una por zona, como ahora", "Que se copie la de la sesión anterior y la cambio si hace falta"] },
      { id: "f_tecnicas", tipo: "text", t: "¿Quiénes atienden? Para elegir en cada sesión", ph: "Silvina, Marcela, Belén" }
    ]},
    { t: "Fichas · Cómo la vas a usar", i: "Para que la ficha sea cómoda en el gabinete.", q: [
      { id: "f_cuando", tipo: "radio", t: "¿Cuándo la completás?", o: ["Durante la sesión, en el celular", "Después, en la compu", "Un poco y un poco"] },
      { id: "f_quien", tipo: "radio", t: "¿Quién ve las fichas?", o: ["Solo yo", "Todas las que atienden ven todo", "Cada una ve solo las de sus clientas"] },
      { id: "f_previo", tipo: "radio", t: "¿Te sirve que la clienta nueva complete sus datos antes de venir, desde el celular?", h: "Vos la encontrás ya cargada en su ficha.", o: ["Sí, me ahorra tiempo", "Más adelante", "No, la completo yo"] },
      { id: "f_consent", tipo: "radio", t: "El consentimiento", o: ["En papel, como ahora", "Que lo firme en el celular", "No uso"] },
      { id: "f_vuelta", tipo: "radio", t: "¿A los cuántos días le toca volver?", h: "Con esto la agenda te avisa a quién escribirle.", o: ["35 a 40 días en todas las zonas", "Depende de la zona"], otroT: "Si depende de la zona, contame cuántos días cada una" },
      { id: "f_imprimir", tipo: "radio", t: "¿Querés poder imprimir la ficha?", o: ["Sí", "No hace falta"] },
      { id: "f_viejas", tipo: "radio", t: "Tus fichas de papel y de Reservo", o: ["Arranco de cero con cada clienta que viene", "Las voy pasando yo de a poco", "Quiero que las pasen por mí"] },
      { id: "f_mas", tipo: "area", t: "¿Algo más que quieras en tu ficha?" }
    ]},
    { t: "Para cerrar", i: "Último paso antes de mandármelo.", q: [
      { id: "top3", tipo: "trio", t: "Si para cuando empieces solo pudieran estar 3 cosas, ¿cuáles serían?", h: "En orden: la 1 es la más importante." },
      { id: "cuando", tipo: "radio", t: "¿Cuándo te gustaría empezar a usarla?", o: ["Lo antes posible", "En enero", "En febrero", "Sin apuro, cuando esté perfecta"] },
      { id: "mas", tipo: "area", t: "¿Algo más que quieras contarme o pedirme?" }
    ]}
  ]
};
