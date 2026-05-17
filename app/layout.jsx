import "./globals.css";

export const metadata = {
  title: "Varela & Asociados — Estudio jurídico",
  description:
    "Asesoramiento legal claro, profesional y enfocado en proteger tus intereses. Soluciones jurídicas serias y personalizadas para personas y empresas.",
  openGraph: {
    title: "Varela & Asociados — Estudio jurídico",
    description:
      "Asesoramiento legal claro, profesional y enfocado en proteger tus intereses.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
