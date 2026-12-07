// MODELO: datos de categorías. "icon" es el nombre del icono; la VISTA lo traduce a componente.
export const categories = [
  {
    id: "tutorias",
    items: ["Cálculo", "Resistencia de Materiales", "Álgebra Lineal", "Estadística"],
    name: "Tutorías",
    icon: "BookOpenCheck",
    accent: "leaf",
    description: "Refuerzo académico en cualquier curso.",
  },
  {
    id: "diseno",
    items: ["Presentaciones", "Branding", "Diseño de Logo", "Infografías"],
    name: "Diseño",
    icon: "PenTool",
    accent: "violet",
    description: "Presentaciones, piezas gráficas y branding.",
  },
  {
    id: "impresiones",
    items: ["Impresión", "Anillado", "Empastado"],
    name: "Impresiones",
    icon: "Printer",
    accent: "leaf",
    description: "Impresión, anillado y empastado.",
  },
  {
    id: "tecnologia",
    items: ["Instalación de Software", "Soporte Técnico", "Mantenimiento"],
    name: "Tecnología",
    icon: "Laptop",
    accent: "violet",
    description: "Soporte técnico e instalación de software.",
  },
  {
    id: "edicion",
    items: ["Edición de Video", "Formato de Documentos", "Audio"],
    name: "Edición",
    icon: "Film",
    accent: "leaf",
    description: "Video, audio y documentos.",
  },
  {
    id: "fotografia",
    items: ["Retratos", "Portafolios", "Productos"],
    name: "Fotografía",
    icon: "Camera",
    accent: "violet",
    description: "Sesiones para proyectos y portafolios.",
  },
  {
    id: "traduccion",
    items: ["Inglés - Español", "Portugués - Español", "Revisión de estilo"],
    name: "Traducción",
    icon: "Languages",
    accent: "leaf",
    description: "Textos académicos en varios idiomas.",
  },
  {
    id: "otros",
    items: [],
    name: "Otros",
    icon: "Sparkles",
    accent: "violet",
    description: "Cualquier otra habilidad útil.",
  },
];

export const getCategory = (id) => categories.find((c) => c.id === id);
