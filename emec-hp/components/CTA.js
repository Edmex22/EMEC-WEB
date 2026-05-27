'use client'
const WA_NUMBER = '524621700092'
const WA_MSG = encodeURIComponent('Hola, me interesa una cotización industrial. Mis requerimientos son:')

export default function CTA() {
  return (
    <section
      id="contacto"
      className="py-24 bg-[#111111] relative overflow-hidden"
    >
      {/* Grid bg */}
      <div className="absolute inset-0 grid-lines opacity-60 pointer-events-none" />

      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,59,29,0.1)_0%,transparent_65%)] pointer-events-none" />

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF3B1D]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF3B1D]/40 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Label */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-10 bg-[#FF3B1D]" />
          <span className="font-body text-xs text-[#FF3B1D] tracking-[0.25em] uppercase font-medium">
            Cotización
          </span>
          <div className="h-px w-10 bg-[#FF3B1D]" />
        </div>

        <h2
          className="font-heading font-900 uppercase text-white leading-none mb-6"
          style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)' }}
        >
          Necesitas una<br />
          <span className="text-[#FF3B1D]">cotización</span> industrial
        </h2>

        <p className="font-body text-[#F3F3F3]/60 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Envíanos tus requerimientos y te ayudamos a encontrar la herramienta, refacción o consumible adecuado para tu operación. Respuesta rápida garantizada.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="card-clip btn-red inline-flex items-center justify-center gap-3 bg-[#FF3B1D] hover:bg-[#CC2E14] text-white font-body font-semibold text-base px-10 py-4 transition-colors duration-200"
          >
            <WhatsAppIcon />
            Contactar por WhatsApp
          </a>
          <a
            href="mailto:contacto@emec.mx"
            className="card-clip inline-flex items-center justify-center gap-3 border border-[#F3F3F3]/20 hover:border-[#FF3B1D]/60 text-[#F3F3F3]/70 hover:text-white font-body font-semibold text-base px-10 py-4 transition-all duration-200"
          >
            <MailIcon />
            Enviar correo
          </a>
        </div>

        {/* Trust badges */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-8">
          {['Respuesta en menos de 2 hrs', 'Sin costo de asesoría', 'CFDI incluido'].map((t) => (
            <div key={t} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#FF3B1D] rotate-45" />
              <span className="font-body text-xs text-[#F3F3F3]/45 tracking-wide">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
    </svg>
  )
}
function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
    </svg>
  )
}
