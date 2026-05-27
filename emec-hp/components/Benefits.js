const benefits = [
  {
    icon: ShieldIcon,
    title: 'Productos originales',
    desc: 'Distribución directa de marcas certificadas. Garantía de fábrica en todos los equipos.',
  },
  {
    icon: BoxIcon,
    title: 'Stock disponible',
    desc: 'Inventario activo en herramienta, consumibles y refacciones. Sin tiempos de espera innecesarios.',
  },
  {
    icon: HeadsetIcon,
    title: 'Atención especializada',
    desc: 'Asesoría técnica real. Te ayudamos a elegir la herramienta o consumible correcto para tu aplicación.',
  },
  {
    icon: ReceiptIcon,
    title: 'Facturación fiscal',
    desc: 'Emitimos CFDI 4.0 para todos tus pedidos. Cumple tus obligaciones fiscales sin complicaciones.',
  },
  {
    icon: TruckIcon,
    title: 'Envíos a todo México',
    desc: 'Enviamos a cualquier punto del país. Logística ágil para que tu operación no se detenga.',
  },
]

export default function Benefits() {
  return (
    <section id="nosotros" className="py-24 bg-[#161616] relative overflow-hidden">
      {/* BG accent */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[radial-gradient(ellipse_at_top_right,rgba(255,59,29,0.08)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-14 max-w-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#FF3B1D]" />
            <span className="font-body text-xs text-[#FF3B1D] tracking-[0.25em] uppercase font-medium">Por qué elegirnos</span>
          </div>
          <h2 className="font-heading font-800 uppercase text-white text-5xl leading-none">
            Ventajas EMEC
          </h2>
          <p className="font-body text-[#F3F3F3]/50 mt-3 text-base leading-relaxed">
            Más de una razón para confiar en nosotros como tu proveedor industrial de cabecera.
          </p>
        </div>

        {/* Benefits list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className="group flex gap-5 bg-[#1A1A1A] border border-[#2B2B2B] hover:border-[#FF3B1D]/30 p-6 card-clip card-hover transition-all duration-200"
            >
              {/* Icon column */}
              <div className="shrink-0">
                <div className="w-12 h-12 border border-[#FF3B1D]/30 group-hover:border-[#FF3B1D]/70 group-hover:bg-[#FF3B1D]/5 flex items-center justify-center text-[#FF3B1D] transition-all duration-200">
                  <b.icon />
                </div>
              </div>
              {/* Content */}
              <div>
                <h3 className="font-heading font-700 uppercase text-white text-lg leading-tight mb-2">
                  {b.title}
                </h3>
                <p className="font-body text-sm text-[#F3F3F3]/55 leading-relaxed">
                  {b.desc}
                </p>
              </div>
            </div>
          ))}

          {/* Filler card with highlight */}
          <div className="bg-[#FF3B1D] p-6 card-clip flex flex-col justify-between">
            <div className="font-heading font-800 uppercase text-white text-3xl leading-tight">
              Tu proveedor<br />industrial<br />confiable
            </div>
            <div className="mt-4 font-body text-white/80 text-sm leading-relaxed">
              Llevamos herramienta profesional y consumibles de calidad a tu empresa, taller u obra.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* Icons */
function ShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  )
}
function BoxIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>
    </svg>
  )
}
function HeadsetIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
    </svg>
  )
}
function ReceiptIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
    </svg>
  )
}
function TruckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
    </svg>
  )
}
