const brands = [
  'Bosch',
  'Milwaukee',
  'DeWalt',
  'Makita',
  'Urrea',
  'Austromex',
  'Truper',
]

export default function Brands() {
  // Duplicate array for seamless loop
  const doubled = [...brands, ...brands]

  return (
    <section id="marcas" className="py-20 bg-[#0D0D0D] border-y border-[#2B2B2B] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-10 bg-[#FF3B1D]" />
          <span className="font-body text-xs text-[#FF3B1D] tracking-[0.25em] uppercase font-medium">Marcas</span>
        </div>
        <h2 className="font-heading font-800 uppercase text-white text-5xl leading-none">
          Trabajamos con los mejores
        </h2>
        <p className="font-body text-[#F3F3F3]/50 mt-3 max-w-xl text-base">
          Distribuidores de marcas líderes en herramienta profesional e industrial. Todos los productos son originales con garantía de fábrica.
        </p>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex overflow-hidden">
          <div className="marquee-track flex gap-0 shrink-0">
            {doubled.map((brand, i) => (
              <div
                key={`${brand}-${i}`}
                className="flex items-center shrink-0"
              >
                <div className="flex items-center gap-3 px-10 py-5 border-r border-[#2B2B2B]">
                  <div className="w-2 h-2 bg-[#FF3B1D] rotate-45 shrink-0" />
                  <span className="font-heading font-700 uppercase text-[#F3F3F3]/40 hover:text-[#FF3B1D] text-2xl tracking-widest transition-colors duration-300 cursor-default whitespace-nowrap">
                    {brand}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Gradient edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0D0D0D] to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0D0D0D] to-transparent pointer-events-none z-10" />
      </div>

      {/* Brand cards (static grid) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {brands.map((brand) => (
            <div
              key={brand}
              className="group card-clip-sm border border-[#2B2B2B] hover:border-[#FF3B1D]/40 bg-[#1A1A1A] hover:bg-[#1F1F1F] p-4 text-center transition-all duration-200 cursor-default"
            >
              <div className="font-heading font-700 uppercase text-[#F3F3F3]/50 group-hover:text-white text-base tracking-wider transition-colors duration-200">
                {brand}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
