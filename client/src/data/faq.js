// Preguntas frecuentes de la portada. La misma lista alimenta la sección visible y el
// JSON-LD FAQPage, así que las respuestas marcadas siempre coinciden con el texto visible.
export const FAQ = [
  {
    q: "¿Qué es Garmin Dashboard?",
    a: "Es un dashboard web independiente que reúne en una sola vista la actividad, la salud, el entrenamiento y las rutas registradas en Garmin Connect, para consultarlas de forma más compacta.",
  },
  {
    q: "¿Puedo crear una cuenta y conectar mi Garmin?",
    a: "No. Está vinculado a una única cuenta de Garmin, la del autor. No es un servicio de registro abierto y no hay login público disponible.",
  },
  {
    q: "¿Qué datos muestra?",
    a: "Pasos, calorías, distancia y actividades recientes; sueño, frecuencia cardiaca, estrés, Body Battery y HRV cuando Garmin Connect dispone de ellos; readiness, minutos de intensidad y resúmenes semanales; y mapas con heatmaps de las actividades que tienen coordenadas.",
  },
  {
    q: "¿La página pública muestra datos personales?",
    a: "No. La landing pública no consulta ni muestra información privada de Garmin. Los datos personales solo se solicitan dentro del área autenticada, que soporta el código MFA cuando Garmin Connect lo pide.",
  },
  {
    q: "¿Es una aplicación oficial de Garmin?",
    a: "No. Es un proyecto independiente hecho con React, Vite, Material UI, Leaflet y un backend en Node.js. No es un producto oficial de Garmin ni está respaldado por Garmin.",
  },
];

export function faqJsonLd(faq = FAQ) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  }).replace(/</g, "\\u003c");
}
