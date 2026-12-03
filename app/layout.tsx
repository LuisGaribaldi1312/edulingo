import type { Metadata, Viewport } from "next";
import { PwaManager } from "@/components/pwa/PwaManager";
import { EdulingoProvider } from "@/lib/store/edulingo-store";
import "./globals.css";

export const metadata: Metadata = {
  title: "EDULINGO | Aprendizaje Académico Gamificado",
  description:
    "Domina Primaria, Secundaria, Preparatoria y Universidad con micro-lecciones interactivas, rachas y repaso espaciado.",
  applicationName: "EDULINGO",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "EDULINGO",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon-maskable.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#10b981",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <EdulingoProvider>
          <PwaManager />
          {children}
        </EdulingoProvider>
      </body>
    </html>
  );
}
