import { Suspense } from "react"

import { listRegions } from "@lib/data/regions"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="sticky top-0 inset-x-0 z-50 group">
      {/* BANNER DE ANUNCIO IMPULSIVO */}
      <div className="bg-brand py-2 text-center overflow-hidden">
        <p className="text-white text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] animate-pulse">
          ⚡ Envío gratis a toda Colombia por compras superiores a $150.000 ⚡
        </p>
      </div>

      <header className="relative h-20 mx-auto border-b duration-200 bg-white/80 backdrop-blur-md border-ui-border-base">
        <nav className="content-container txt-xsmall-plus text-ui-fg-subtle flex items-center justify-between w-full h-full text-small-regular">
          
          {/* LADO IZQUIERDO: MENÚ */}
          <div className="flex-1 basis-0 h-full flex items-center">
            <div className="h-full">
              <SideMenu regions={regions} locales={locales} currentLocale={currentLocale} />
            </div>
          </div>

          {/* CENTRO: LOGO SARA STORE */}
          <div className="flex items-center h-full">
            <LocalizedClientLink
              href="/"
              className="txt-compact-xlarge-plus hover:text-brand transition-colors duration-200 uppercase font-black tracking-tighter text-2xl"
              data-testid="nav-store-link"
            >
              <span className="text-brand">Sara</span>
              <span className="text-black">Store</span>
            </LocalizedClientLink>
          </div>

          {/* LADO DERECHO: CUENTA Y CARRITO */}
          <div className="flex items-center gap-x-6 h-full flex-1 basis-0 justify-end">
            <div className="hidden small:flex items-center gap-x-6 h-full font-semibold">
              <LocalizedClientLink
                className="hover:text-brand transition-colors duration-200"
                href="/account"
                data-testid="nav-account-link"
              >
                Cuenta
              </LocalizedClientLink>
            </div>
            
            <div className="bg-brand/10 p-2 rounded-full hover:bg-brand/20 transition-all duration-300">
              <Suspense
                fallback={
                  <LocalizedClientLink
                    className="hover:text-brand flex gap-2 font-bold"
                    href="/cart"
                    data-testid="nav-cart-link"
                  >
                    Carrito (0)
                  </LocalizedClientLink>
                }
              >
                <CartButton />
              </Suspense>
            </div>
          </div>
        </nav>
      </header>
    </div>
  )
}