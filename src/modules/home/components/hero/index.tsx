import { Button, Heading } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <div className="h-[80vh] w-full border-b border-ui-border-base relative bg-gray-50 overflow-hidden">
      {/* CÍRCULO DE FONDO PARA DAR ESTILO (Efecto visual) */}
      <div className="absolute -top-[10%] -right-[10%] w-[500px] h-[500px] bg-brand/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-[10%] -left-[10%] w-[400px] h-[400px] bg-brand/10 rounded-full blur-3xl" />

      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center small:p-32 gap-6">
        <span>
          <Heading
            level="h1"
            className="text-4xl-semi leading-tight text-ui-fg-base font-black uppercase tracking-tighter sm:text-6xl"
          >
            Lo mejor de la tendencia <br /> 
            <span className="text-brand">en la puerta de tu casa</span>
          </Heading>
          <Heading
            level="h2"
            className="text-lg-regular text-ui-fg-subtle mt-4 max-w-[600px] mx-auto"
          >
            En <b>Sara Store</b> seleccionamos los productos más virales con envíos rápidos y seguros a toda <b>Colombia</b>. 🇨🇴
          </Heading>
        </span>

        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <LocalizedClientLink href="/store">
            <button className="bg-brand hover:bg-brand-dark text-white px-10 py-4 rounded-large font-bold text-lg shadow-xl shadow-brand/20 transition-all transform hover:scale-105 animate-heartbeat">
              COMPRAR AHORA
            </button>
          </LocalizedClientLink>
          
          <LocalizedClientLink href="/store">
            <button className="bg-white border-2 border-brand text-brand hover:bg-brand/5 px-10 py-4 rounded-large font-bold text-lg transition-all">
              VER OFERTAS
            </button>
          </LocalizedClientLink>
        </div>

        {/* BADGES DE CONFIANZA RÁPIDOS */}
        <div className="flex gap-6 mt-12 opacity-70">
          <div className="flex items-center gap-2">
            <span className="text-brand">✔</span>
            <span className="text-xs font-bold uppercase tracking-widest">Pago Seguro</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-brand">✔</span>
            <span className="text-xs font-bold uppercase tracking-widest">Garantía</span>
          </div>
        </div>
      </div>

      {/* ESPACIO PARA IMAGEN: Si tienes una imagen de fondo, puedes descomentar esto */}
      {/* <div className="absolute inset-0 z-0">
        <Image
          src="/hero-banner.jpg"
          layout="fill"
          objectFit="cover"
          alt="Sara Store Hero"
          priority
        />
      </div> 
      */}
    </div>
  )
}

export default Hero
