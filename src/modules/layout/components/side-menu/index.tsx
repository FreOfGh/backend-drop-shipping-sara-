"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { ArrowRightMini, XMark, ShoppingCart, User, Cash, House } from "@medusajs/icons" // Añadimos iconos
import { Text, clx, useToggleState } from "@medusajs/ui"
import { Fragment } from "react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"
import { HttpTypes } from "@medusajs/types"
import { Locale } from "@lib/data/locales"

// Mapeamos los items con iconos para que sea más visual e impulsivo
const SideMenuItems = [
  { name: "Inicio", href: "/", icon: <House /> },
  { name: "Tienda", href: "/store", icon: <Cash /> },
  { name: "Mi Cuenta", href: "/account", icon: <User /> },
  { name: "Carrito", href: "/cart", icon: <ShoppingCart /> },
]

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
}

const SideMenu = ({ regions, locales, currentLocale }: SideMenuProps) => {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative h-full flex items-center transition-all ease-out duration-200 focus:outline-none hover:text-brand font-bold uppercase tracking-widest text-sm"
                >
                  Menú
                </Popover.Button>
              </div>

              {open && (
                <div
                  className="fixed inset-0 z-[50] bg-black/40 backdrop-blur-sm pointer-events-auto"
                  onClick={close}
                  data-testid="side-menu-backdrop"
                />
              )}

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="opacity-0 -translate-x-10"
                enterTo="opacity-100 translate-x-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-x-0"
                leaveTo="opacity-0 -translate-x-10"
              >
                <PopoverPanel className="flex flex-col absolute w-full pr-4 sm:pr-0 sm:w-1/3 2xl:w-1/4 sm:min-w-min h-[calc(100vh-1rem)] z-[51] inset-x-0 text-sm m-2">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex flex-col h-full bg-white rounded-rounded shadow-2xl justify-between p-6 border-l-4 border-brand"
                  >
                    <div className="flex justify-between items-center" id="menu-header">
                      <Text className="text-brand font-bold italic text-xl">SARA STORE</Text>
                      <button data-testid="close-menu-button" onClick={close} className="text-gray-500 hover:text-brand">
                        <XMark />
                      </button>
                    </div>

                    <ul className="flex flex-col gap-4 items-start justify-start mt-8">
                      {SideMenuItems.map((item) => {
                        return (
                          <li key={item.name} className="w-full">
                            <LocalizedClientLink
                              href={item.href}
                              className="text-2xl flex items-center gap-4 py-2 px-4 rounded-lg hover:bg-brand-light/10 hover:text-brand transition-all duration-200 font-medium"
                              onClick={close}
                              data-testid={`${item.name.toLowerCase()}-link`}
                            >
                              <span className="text-brand">{item.icon}</span>
                              {item.name}
                            </LocalizedClientLink>
                          </li>
                        )
                      })}
                    </ul>

                    <div className="flex flex-col gap-y-6 bg-gray-50 p-4 rounded-lg">
                      {/* Badge impulsivo de Envío */}
                      <div className="bg-action-success/10 p-3 rounded-md border border-action-success/20 mb-2">
                        <Text className="text-action-success font-bold text-center text-xs">
                          🇨🇴 ENVÍOS A TODA COLOMBIA
                        </Text>
                      </div>

                      {!!locales?.length && (
                        <div
                          className="flex justify-between items-center cursor-pointer hover:text-brand"
                          onMouseEnter={languageToggleState.open}
                          onMouseLeave={languageToggleState.close}
                        >
                          <LanguageSelect
                            toggleState={languageToggleState}
                            locales={locales}
                            currentLocale={currentLocale}
                          />
                          <ArrowRightMini
                            className={clx(
                              "transition-transform duration-150",
                              languageToggleState.state ? "-rotate-90" : ""
                            )}
                          />
                        </div>
                      )}
                      
                      <div
                        className="flex justify-between items-center cursor-pointer hover:text-brand"
                        onMouseEnter={countryToggleState.open}
                        onMouseLeave={countryToggleState.close}
                      >
                        {regions && (
                          <CountrySelect
                            toggleState={countryToggleState}
                            regions={regions}
                          />
                        )}
                        <ArrowRightMini
                          className={clx(
                            "transition-transform duration-150",
                            countryToggleState.state ? "-rotate-90" : ""
                          )}
                        />
                      </div>

                      <Text className="flex flex-col txt-compact-small text-gray-400 mt-4 border-t pt-4">
                        <span>© {new Date().getFullYear()} Sara Store.</span>
                        <span className="text-[10px]">Hecho para Colombia con ❤️</span>
                      </Text>
                    </div>
                  </div>
                </PopoverPanel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu