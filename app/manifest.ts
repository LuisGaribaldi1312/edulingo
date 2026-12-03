import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "EDULINGO — Aprendizaje Académico Gamificado",
    short_name: "EDULINGO",
    description:
      "Micro-lecciones interactivas para Primaria, Secundaria, Preparatoria y Universidad con rachas y repaso espaciado.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#f8fafc",
    theme_color: "#10b981",
    categories: ["education", "productivity"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "128x128 256x256 512x512",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon-maskable.svg",
        sizes: "512x512",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
