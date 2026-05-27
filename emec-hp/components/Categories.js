const categories = [
  {
    name: 'Herramienta Eléctrica',
    desc: 'Taladros, esmeriles, sierras, rotomartillos y más. Potencia y precisión industrial.',
    icon: BoltIcon,
    accent: true,
  },
  {
    name: 'Herramienta Inalámbrica',
    desc: 'Sistemas a batería de alto rendimiento. Libertad de movimiento sin sacrificar potencia.',
    icon: WifiIcon,
    accent: false,
  },
  {
    name: 'Abrasivos Austromex',
    desc: 'Discos de corte, desbaste y lijado. Distribuidor autorizado Austromex.',
    icon: CircleIcon,
    accent: false,
  },
  {
    name: 'Consumibles Industriales',
    desc: 'Brocas, puntas, accesorios y materiales de consumo para operación continua.',
    icon: PackageIcon,
    accent: false,
  },
  {
    name: 'Refacciones',
    desc: 'Piezas de repuesto y componentes originales para mantenimiento de equipos.',
    icon: WrenchIcon,
    accent: false,
  },
  {
    name: 'Compresores y Neumática',
    desc: 'Compresores de aire, herramientas neumáticas y accesorios de presión.',
    icon: WindIcon,
    accent: false,
  },
]

export default function Categories() {
  return (
    <section id="categorias" className="py-24 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#FF3B1D]" />
            <span className="font-body text-xs text-[#FF3B1D] tracking-[0.25em] uppercase font-medium">Portafolio</span>
          </div>
          <h2 className="font-heading font-800 uppercase text-white text-5xl leading-none">
            Categorías
          </h2>
          <p className="font-body text-[#F3F3F3]/55 mt-3 max-w-xl text-base">
            Soluciones completas para cada necesidad industrial. Del equipo de potencia al consumible.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <div
              key={cat.name}
              className={`card-clip card-hover group relative p-7 border cursor-pointer ${
                cat.accent
                  ? 'bg-[#FF3B1D] border-[#FF3B1D] text-white'
                  : 'bg-[#1A1A1A] border-[#2B2B2B] hover:border-[#3A3A3A] text-[#F3F3F3]'
              }`}
            >
              {/* Number label */}
              <div className={`font-heading font-700 text-6xl leading-none mb-5 opacity-10 absolute top-5 right-6 ${
                cat.accent ? 'text-white' : 'text-[#FF3B1D]'
              }`}>
                {String(i + 1).padStart(2, '0')}
              </div>

              {/* Icon */}
              <div className={`mb-5 w-11 h-11 flex items-center justify-center border ${
                cat.accent
                  ? 'border-white/30 text-white'
                  : 'border-[#FF3B1D]/30 text-[#FF3B1D] group-hover:border-[#FF3B1D]/60'
              } transition-colors`}>
                <cat.icon />
              </div>

              <h3 className={`font-heading font-700 uppercase text-xl leading-tight mb-2 ${
                cat.accent ? 'text-white' : 'text-white'
              }`}>
                {cat.name}
              </h3>
              <p className={`font-body text-sm leading-relaxed ${
                cat.accent ? 'text-white/80' : 'text-[#F3F3F3]/55'
              }`}>
                {cat.desc}
              </p>

              {/* Arrow */}
              <div className={`mt-6 flex items-center gap-2 font-body text-xs font-semibold tracking-wide uppercase ${
                cat.accent ? 'text-white' : 'text-[#FF3B1D]'
              }`}>
                Ver productos
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Icons */
function BoltIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  )
}
function WifiIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>
    </svg>
  )
}
function CircleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>
    </svg>
  )
}
function PackageIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  )
}
function WrenchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  )
}
function WindIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>
    </svg>
  )
}
