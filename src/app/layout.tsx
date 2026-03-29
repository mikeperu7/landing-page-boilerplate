import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nombre de la Empresa | Tu Slogan Aquí",
  description: "Descripción genérica de los servicios y soluciones integrales que ofrece tu empresa para optimizar recursos y garantizar resultados.",
  openGraph: {
    title: "Nombre de la Empresa - Soluciones Integrales para tu Negocio",
    description: "Descripción genérica de los servicios y soluciones integrales que ofrece tu empresa para optimizar recursos y garantizar resultados.",
    url: "https://ejemplo.com", // REEMPLAZAR POR TU URL FINAL
    siteName: "Nombre de la Empresa",
    locale: "es_PE",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Nombre de la Empresa - Servicios y Consultoría",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans overflow-x-hidden">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
