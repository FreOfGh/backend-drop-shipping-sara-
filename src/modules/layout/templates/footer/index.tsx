import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import { Text, clx } from "@medusajs/ui"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import MedusaCTA from "@modules/layout/components/medusa-cta"

export default async function Footer() {
  const { collections } = await listCollections({
    fields: "*products",
  })
  const productCategories = await listCategories()

  return (
    <footer className="border-t border-ui-border-base w-full bg-gray-50">
      <div className="content-container flex flex-col w-full">
        <div className="flex flex-col gap-y-12 xsmall:flex-row items-start justify-between py-20">
          
          {/* COLUMNA 1: INFO MARCA */}
          <div className="flex flex-col gap-y-4 max-w-[300px]">
            <LocalizedClientLink
              href="/"
              className="txt-compact-xlarge-plus text-brand hover:text-brand-dark uppercase font-black text-2xl"
            >
              Sara Store
            </LocalizedClientLink>
            <Text className="text-ui-fg-subtle txt-small">
              La tienda favorita de Colombia. Productos tendencia, calidad garantizada y envíos seguros a todo el país.
            </Text>
            {/* BADGE DE CONFIANZA COLOMBIA */}
            <div className="flex items-center gap-2 mt-2">
              <span className="text-2xl">🇨🇴</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Envíos Nacionales</span>
            </div>
          </div>

          {/* COLUMNA 2: CATEGORÍAS */}
          <div className="text-small-regular gap-10 md:gap-x-16 grid grid-cols-2 sm:grid-cols-3">
            {productCategories && productCategories?.length > 0 && (
              <div className="flex flex-col gap-y-4">
                <span className="txt-small-plus txt-ui-fg-base font-bold uppercase tracking-widest text-brand">
                  Categorías
                </span>
                <ul className="grid grid-cols-1 gap-2" data-testid="footer-categories">
                  {productCategories?.slice(0, 6).map((c) => {
                    if (c.parent_category) return null
                    return (
                      <li className="flex flex-col gap-2 text-ui-fg-subtle txt-small" key={c.id}>
                        <LocalizedClientLink
                          className="hover:text-brand transition-colors"
                          href={`/categories/${c.handle}`}
                        >
                          {c.name}
                        </LocalizedClientLink>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}

            {/* COLUMNA 3: COLECCIONES O ENLACES ÚTILES */}
            <div className="flex flex-col gap-y-4">
              <span className="txt-small-plus txt-ui-fg-base font-bold uppercase tracking-widest">
                Soporte
              </span>
              <ul className="grid grid-cols-1 gap-y-2 text-ui-fg-subtle txt-small">
                <li><LocalizedClientLink href="/account" className="hover:text-brand">Mi Cuenta</LocalizedClientLink></li>
                <li><LocalizedClientLink href="/store" className="hover:text-brand">Seguir Pedido</LocalizedClientLink></li>
                <li><LocalizedClientLink href="/store" className="hover:text-brand">Términos y Condiciones</LocalizedClientLink></li>
              </ul>
            </div>

            {/* COLUMNA 4: MÉTODOS DE PAGO (Visual) */}
            <div className="flex flex-col gap-y-4">
              <span className="txt-small-plus txt-ui-fg-base font-bold uppercase tracking-widest">
                Pagos Seguros
              </span>
              <div className="grid grid-cols-2 gap-2 opacity-60 grayscale hover:grayscale-0 transition-all">
                {/* Estos son placeholders, luego pondremos los iconos de Wompi/PSE */}
                <div className="bg-gray-200 h-8 w-12 rounded flex items-center justify-center text-[8px] font-bold">PSE</div>
                <div className="bg-gray-200 h-8 w-12 rounded flex items-center justify-center text-[8px] font-bold">VISA</div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex w-full mb-16 justify-between items-center text-ui-fg-muted border-t border-gray-200 pt-8">
          <Text className="txt-compact-small">
            © {new Date().getFullYear()} <span className="font-bold text-brand">Sara Store</span>. Todos los derechos reservados.
          </Text>
          <div className="hidden sm:block">
             <MedusaCTA />
          </div>
        </div>
      </div>
    </footer>
  )
}