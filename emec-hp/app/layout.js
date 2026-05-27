import './globals.css'

export const metadata = {
  title: 'EMEC High Performance — Herramientas y soluciones industriales',
  description:
    'Distribución de herramienta eléctrica, abrasivos Austromex, consumibles industriales, refacciones y compresores. Bosch, Milwaukee, DeWalt, Makita, Urrea.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#111111] text-white antialiased">
        {children}
      </body>
    </html>
  )
}
