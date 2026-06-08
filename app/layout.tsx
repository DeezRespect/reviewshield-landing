import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReviewShield — Gestión de reseñas de Google con IA",
  description:
    "ReviewShield detecta cada nueva reseña de Google Business y genera una respuesta en tu tono en segundos. Para consultorios, gimnasios, restaurantes y negocios locales.",
  openGraph: {
    title: "ReviewShield — Respondé reseñas de Google con IA",
    description:
      "Tu negocio pierde clientes por reseñas sin responder. ReviewShield las responde por vos, con IA, en tu tono.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
