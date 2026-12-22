import { Fragment, useState } from 'react'
import { Dialog, Disclosure, Popover, Transition } from '@headlessui/react'
import { Link, NavLink } from 'react-router-dom'
import {
  Bars3Icon,
  Battery100Icon,
  BoltIcon,
  ClipboardDocumentCheckIcon,
  CpuChipIcon,
  KeyIcon,
  PencilSquareIcon,
  SunIcon,
  WrenchScrewdriverIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'
import { ChevronDownIcon, PhoneIcon, PlayCircleIcon } from '@heroicons/react/20/solid'
import logo from '../assets/svg/logo-horizontal.svg'
import { SERVICES } from '@/lib/services'

const icons = {
  ingenieria: PencilSquareIcon,
  'media-tension': BoltIcon,
  pruebas: ClipboardDocumentCheckIcon,
  'energias-renovables': SunIcon,
  'generacion-respaldo': Battery100Icon,
  automatizacion: CpuChipIcon,
  mantenimiento: WrenchScrewdriverIcon,
  'proyectos-llave-en-mano': KeyIcon,
}

const products = SERVICES.map((service) => ({
  name: service.title,
  description: service.summary,
  href: `/services#${service.id}`,
  icon: icons[service.id],
}))
const callsToAction = [
  { name: 'Cotización', href: '/contact', icon: PlayCircleIcon },
  { name: 'Emergencias 24/7', href: 'https://wa.me/50376765329', icon: PhoneIcon },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

// The current page is marked with an amber bar under its link.
const desktopLink = ({ isActive }) =>
  classNames(
    'ges-focus border-b-2 py-1 font-medium text-footer-bg-color transition-colors hover:border-global-main-color',
    isActive ? 'border-global-main-color' : 'border-transparent',
  )

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  return (

    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8" aria-label="Principal">
        <div className="flex lg:flex-1">
          <NavLink to="/" className="-m-1.5 p-1.5">
            <img className="h-14 w-auto sm:h-16 my-3" src={logo} alt="Global Electric Services – Inicio" width={264} height={64} />
          </NavLink>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Abrir menú</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <Popover.Group className="hidden lg:flex lg:gap-x-12">
          <Popover className="relative">
            <Popover.Button className="ges-focus flex items-center gap-x-1 py-1 font-medium text-footer-bg-color">
              Servicios
              <ChevronDownIcon className="h-5 w-5 flex-none text-gray-400" aria-hidden="true" />
            </Popover.Button>

            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 translate-y-1"
              enterTo="opacity-100 translate-y-0"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-1"
            >
              <Popover.Panel className="absolute -left-8 top-full z-10 mt-3 w-screen max-w-2xl overflow-hidden rounded-sm border-t-2 border-global-main-color bg-white shadow-xl">
                <div className="grid grid-cols-2 gap-x-2 p-4">
                  {products.map((item) => (
                    <div
                      key={item.name}
                      className="group relative flex items-start gap-x-4 rounded-sm p-3 text-sm leading-6 hover:bg-gray-50"
                    >
                      <div className="flex h-11 w-11 flex-none items-center justify-center rounded-sm bg-gray-100 group-hover:bg-white">
                        <item.icon className="h-6 w-6 text-footer-bg-color" aria-hidden="true" />
                      </div>
                      <div className="flex-auto">
                        <Popover.Button as={Link} to={item.href} className="block font-semibold text-gray-900">
                          {item.name}
                          <span className="absolute inset-0" />
                        </Popover.Button>
                        <p className="mt-0.5 leading-5 text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50">
                  {callsToAction.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="flex items-center justify-center gap-x-2.5 p-3 text-sm font-semibold leading-6 text-gray-900 hover:bg-gray-100"
                    >
                      <item.icon className="h-5 w-5 flex-none text-gray-400" aria-hidden="true" />
                      {item.name}
                    </a>
                  ))}
                </div>
              </Popover.Panel>
            </Transition>
          </Popover>

          <NavLink to="/proyects" className={desktopLink}>
            Proyectos
          </NavLink>
          <NavLink to="/about" className={desktopLink}>
            Nosotros
          </NavLink>
          <NavLink to="/contact" className={desktopLink}>
            Contacto
          </NavLink>
        </Popover.Group>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <a href="https://wa.me/50376765329" target="_blank" rel="noreferrer" className="ges-btn ges-focus">
            Cotizar por WhatsApp
          </a>
        </div>
      </nav>
      <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
        <div className="fixed inset-0 z-50 bg-footer-bg-color/50" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <NavLink to="/home" className="-m-1.5 p-1.5">
              <img
                className="h-12 w-auto"
                src={logo}
                alt="Global Electric Services – Inicio"
                onClick={() => setMobileMenuOpen(false)}
              />
            </NavLink>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Cerrar menú</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <Disclosure as="div" className="-mx-3">
                  {({ open }) => (
                    <>
                      <Disclosure.Button className="flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                        Servicios
                        <ChevronDownIcon
                          className={classNames(open ? 'rotate-180' : '', 'h-5 w-5 flex-none')}
                          aria-hidden="true"
                        />
                      </Disclosure.Button>
                      <Disclosure.Panel className="mt-2 space-y-2">
                        {[...products, ...callsToAction].map((item) => (
                          <Disclosure.Button
                            key={item.name}
                            as="a"
                            href={item.href}
                            className="block rounded-lg py-2 pl-6 pr-3 text-sm font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.name}
                          </Disclosure.Button>
                        ))}
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
                <NavLink
                  to="/proyects"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Proyectos
                </NavLink>
                <NavLink
                  to="/about"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Nosotros
                </NavLink>
                <NavLink
                  to="/contact"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contacto
                </NavLink>
              </div>
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>

  )
}
