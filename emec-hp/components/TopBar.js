'use client'
export default function TopBar() {
  return (
    <div className="bg-[#FF3B1D] text-white text-xs font-body font-medium tracking-wide py-2 overflow-hidden">
      <div className="flex items-center justify-center gap-8 px-4 text-center">
        <span>Atención especializada</span>
        <span className="hidden sm:inline opacity-60">|</span>
        <span className="hidden sm:inline">Envíos a todo México</span>
        <span className="hidden sm:inline opacity-60">|</span>
        <span className="hidden sm:inline">Productos originales garantizados</span>
        <span className="sm:hidden">Envíos · Originales · Especialistas</span>
      </div>
    </div>
  )
}
