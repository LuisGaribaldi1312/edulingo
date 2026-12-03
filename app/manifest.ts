import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EDULINGO — Aprendizaje Académico Gamificado",
    short_name: "EDULINGO",
    description:
      "Micro-lecciones interactivas para Primaria, Secundaria, Preparatoria y Universidad.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#10b981",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
