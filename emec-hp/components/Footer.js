'use client'
const WA_NUMBER = '524621700092'
const WA_MSG = encodeURIComponent('Hola, necesito información sobre herramienta industrial.')

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0D0D0D] border-t border-[#2B2B2B]">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-[#FF3B1D] flex items-center justify-center card-clip-sm shrink-0">
                <span className="font-heading font-900 text-white text-sm">HP</span>
              </div>
              <div>
                <div className="font-heading font-800 text-white text-xl tracking-widest uppercase leading-none">EMEC</div>
                <div className="font-body text-[9px] text-[#FF3B1D] tracking-[0.2em] uppercase font-medium">High Performance</div>
              </div>
            </div>
            <p className="font-body text-sm text-[#F3F3F3]/45 leading-relaxed max-w-sm mb-6">
              Herramientas, refacciones y soluciones industriales. Distribuidores autorizados de marcas líderes. Atención especializada para empresas, talleres y contratistas.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { label: 'WhatsApp', href: `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`, icon: WAIcon },
                { label: 'Facebook', href: '#', icon: FBIcon },
                { label: 'Instagram', href: '#', icon: IGIcon },
              ].map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 border border-[#2B2B2B] hover:border-[#FF3B1D] hover:text-[#FF3B1D] text-[#F3F3F3]/40 flex items-center justify-center transition-all duration-200"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-heading font-700 uppercase text-white text-sm tracking-widest mb-5">
              Navegación
            </h4>
            <ul className="space-y-3">
              {['Inicio', 'Categorías', 'Marcas', 'Nosotros', 'Contacto'].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}`}
                    className="font-body text-sm text-[#F3F3F3]/45 hover:text-[#FF3B1D] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-[#FF3B1D] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-700 uppercase text-white text-sm tracking-widest mb-5">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-[#F3F3F3]/45 hover:text-[#FF3B1D] transition-colors duration-200 flex items-start gap-3 group"
                >
                  <span className="mt-0.5 shrink-0 text-[#FF3B1D]"><WAIcon /></span>
                  <span>WhatsApp<br /><span className="text-[#F3F3F3]/30 text-xs">Cotizaciones y atención</span></span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contacto@emec.mx"
                  className="font-body text-sm text-[#F3F3F3]/45 hover:text-[#FF3B1D] transition-colors duration-200 flex items-start gap-3 group"
                >
                  <span className="mt-0.5 shrink-0 text-[#FF3B1D]"><MailIcon /></span>
                  <span>contacto@emec.mx<br /><span className="text-[#F3F3F3]/30 text-xs">Correo electrónico</span></span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 text-[#FF3B1D]"><MapIcon /></span>
                <span className="font-body text-sm text-[#F3F3F3]/45">
                  Irapuato, Guanajuato<br /><span className="text-[#F3F3F3]/30 text-xs">México</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2B2B2B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-[#F3F3F3]/25">
            &copy; {year} EMEC High Performance. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-1.5 bg-[#FF3B1D] rotate-45" />
            <span className="font-body text-xs text-[#F3F3F3]/25 tracking-wide uppercase">
              Irapuato, Guanajuato, México
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function WAIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
    </svg>
  )
}
function FBIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}
function IGIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )
}
function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
    </svg>
  )
}
function MapIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  )
}
