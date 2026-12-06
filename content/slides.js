/* LOS 5 SLIDES DEL INICIO (el panel oscuro). Cada slide tiene un "layout":
   - "text": título + texto sobre una imagen o video de fondo.
   - "grid": mosaico de trabajos; "images" es la lista de imágenes cuadradas (recomendado: 18, en 9 columnas x 2 filas).
   - "team": como "text", más retratos a la derecha ("images") y una fila de especialidades ("ticker").
   Campos comunes: focus (zona de la foto que se prioriza: "left bottom", "right top", "center"...), image (fondo, por ejemplo "assets/slides/slide-01.jpg", 1600x640 px recomendado), video (opcional, MP4 mudo),
   button ({ label, href } o null si no lleva botón). */
window.SLIDES = [
  { layout: "text", title: "Comunicamos tu marca", text: "Para que haya coherencia entre lo que es, lo que dice y lo que la gente percibe.",
    image: "assets/slides/slide-01.jpg", focus: "left bottom", video: "", button: null },
  { layout: "grid", alt: "Trabajos de Guerbon", images: ["assets/works/mosaico-01.jpg","assets/works/mosaico-02.jpg","assets/works/mosaico-03.jpg","assets/works/mosaico-04.jpg","assets/works/mosaico-05.jpg","assets/works/mosaico-06.jpg","assets/works/mosaico-07.jpg","assets/works/mosaico-08.jpg","assets/works/mosaico-09.jpg","assets/works/mosaico-10.jpg","assets/works/mosaico-11.jpg","assets/works/mosaico-12.jpg","assets/works/mosaico-13.jpg","assets/works/mosaico-14.jpg","assets/works/mosaico-15.jpg","assets/works/mosaico-16.jpg","assets/works/mosaico-17.jpg","assets/works/mosaico-18.jpg"] },
  { layout: "text", title: "Un solo equipo para toda tu comunicación.", text: "Estrategia, diseño, contenido, web, redes y publicidad. Una misma dirección.",
    image: "assets/slides/slide-03.jpg", focus: "right bottom", video: "", button: null },
  { layout: "team", title: "Quiénes somos", text: "Trabajamos en distintas áreas con clientes de todo tipo.",
    image: "assets/slides/slide-04.jpg", focus: "left top", video: "", button: null,
    images: ["assets/team/equipo-01.jpg", "assets/team/equipo-02.jpg", "assets/team/equipo-03.jpg", "assets/team/equipo-04.jpg", "assets/team/equipo-05.jpg", "assets/team/equipo-06.jpg", "assets/team/equipo-07.jpg"],
    ticker: ["Diseño gráfico", "Diseño multimedia", "Desarrollo web", "Pauta paga", "Fotografía", "Video", "Marketing estratégico", "Redes"] },
  { layout: "text", title: "Hablemos de ideas", text: "[AGREGAR TEXTO BREVE]",
    image: "assets/slides/slide-05.jpg", focus: "left top", video: "", button: { label: "Contacto", href: "#contacto" } }
];
