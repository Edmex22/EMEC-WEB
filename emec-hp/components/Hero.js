'use client'
const WA_NUMBER = '524621700092'
const WA_MSG = encodeURIComponent('Hola, necesito una cotización de herramienta industrial.')

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#111111] grid-lines"
    >
      {/* Radial glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(255,59,29,0.12)_0%,transparent_70%)]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,59,29,0.07)_0%,transparent_65%)]" />
      </div>

      {/* Decorative vertical red line */}
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-[#FF3B1D] to-transparent opacity-60" />

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-48 h-48 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-48 h-1 bg-[#FF3B1D] opacity-30" />
        <div className="absolute top-0 right-0 w-1 h-48 bg-[#FF3B1D] opacity-30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="fade-up flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-[#FF3B1D]" />
            <span className="font-body text-xs text-[#FF3B1D] tracking-[0.25em] uppercase font-medium">
              Distribución industrial
            </span>
          </div>

          {/* Main title */}
          <h1 className="fade-up delay-1 font-heading font-900 uppercase leading-none text-white mb-6"
            style={{ fontSize: 'clamp(2.6rem, 7vw, 5.5rem)', letterSpacing: '-0.01em' }}
          >
            Herramientas<br />
            <span className="text-[#FF3B1D]">industriales</span> y<br />
            consumibles<br />
            profesionales
          </h1>

          {/* Subtitle */}
          <p className="fade-up delay-2 font-body text-[#F3F3F3]/65 text-lg leading-relaxed mb-10 max-w-xl">
            Soluciones de alto rendimiento para construcción, metalmecánica, mantenimiento e industria. Marcas líderes, stock disponible y atención especializada.
          </p>

          {/* CTAs */}
          <div className="fade-up delay-3 flex flex-col sm:flex-row gap-4">
            <a
              href="#categorias"
              className="card-clip btn-red inline-flex items-center justify-center gap-2 bg-[#FF3B1D] hover:bg-[#CC2E14] text-white font-body font-semibold text-sm px-8 py-4 transition-colors duration-200"
            >
              Ver categorías
              <ArrowRight />
            </a>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="card-clip inline-flex items-center justify-center gap-2 border border-[#F3F3F3]/20 hover:border-[#FF3B1D] text-white hover:text-[#FF3B1D] font-body font-semibold text-sm px-8 py-4 transition-all duration-200"
            >
              <WhatsAppIcon />
              Cotizar por WhatsApp
            </a>
          </div>

          {/* Stats bar */}
          <div className="fade-up delay-4 mt-16 grid grid-cols-3 gap-6 border-t border-[#2B2B2B] pt-8 max-w-lg">
            {[
              { num: '7+', label: 'Marcas líderes' },
              { num: '6', label: 'Categorías' },
              { num: '100%', label: 'Originales' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-heading font-800 text-[#FF3B1D] text-3xl leading-none">{s.num}</div>
                <div className="font-body text-xs text-[#F3F3F3]/50 mt-1 uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#111111] to-transparent pointer-events-none" />
    </section>
  )
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
    </svg>
  )
}
