import React from 'react'
import { NavLink } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { PAGE_META } from '@/lib/site'

export const Page404 = () => {
  return (
    <>
      <Seo {...PAGE_META.notFound} />
      <main className="grid min-h-full place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8">
        <div className="text-center">
          <p className="text-base font-semibold text-global-main-color">404</p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">Página no encontrada</h1>
          <p className="mt-6 text-base leading-7 text-gray-600">Lo sentimos, no pudimos encontrar la página que buscas.</p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <NavLink
              to='/'
              className="rounded-md bg-global-main-color px-3.5 py-2.5 text-sm font-semibold text-footer-bg-color shadow-sm hover:bg-global-main-color-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-footer-bg-color"
            >
              Regresar a Inicio
            </NavLink>
            <NavLink to="/contact" className="text-sm font-semibold text-gray-900">
              Obtén ayuda <span aria-hidden="true">&rarr;</span>
            </NavLink>
          </div>
        </div>
      </main>
    </>
  )
}
