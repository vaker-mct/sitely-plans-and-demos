/** Monthly maintenance, charged on top of either plan (not a plan of its own). */
export const maintenance = {
  price: "$50.000",
  includes: ["Hosting ultra-rápido", "Soporte 24/7", "Optimizaciones mensuales"],
};

export const plans = [
  {
    name: "Presencia Express",
    tag: "Para empezar",
    text: "Una landing. Lista para lanzar.",
    price: "$100.000",
    features: ["Landing page", "Google Maps", "Botón directo de contacto", "Optimización móvil"],
    featured: false,
  },
  {
    name: "Sistema Web Completo",
    tag: "Más elegido",
    text: "Tu web entera. Hecha para vender.",
    price: "$250.000",
    features: [
      "Web de varias secciones",
      "Google Maps",
      "Copywriting StoryBrand",
      "SEO local",
      "Analítica de conversión",
    ],
    featured: true,
  },
];
