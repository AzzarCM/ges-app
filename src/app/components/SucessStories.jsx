import { useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'

import image1 from '../assets/img/poste_1-thumb.webp'
import image2 from '../assets/img/tablero_1-thumb.webp'
import image3 from '../assets/img/flir_1-thumb.webp'
import image4 from '../assets/img/planta_1-thumb.webp'
import image5 from '../assets/img/subestacion_1-thumb.webp'
import image6 from '../assets/img/planta_2-thumb.webp'
import image7 from '../assets/img/medidor_1-thumb.webp'

// `drift`: how far the column moves (px) while the section crosses the screen.
const columns = [
  { images: [image1, image2], drift: 50, className: 'pt-16 sm:pt-24' },
  { images: [image3, image4, image5], drift: -50, className: '' },
  { images: [image6, image7], drift: 90, className: 'pt-16 sm:pt-24' },
]

export const SucessStories = () => {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
      gsap.utils.toArray('.photo-column').forEach((column, i) => {
        gsap.fromTo(
          column,
          { y: -columns[i].drift },
          {
            y: columns[i].drift,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    })
  }, { scope: root })

  return (
    <section ref={root} className="overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-14 px-6 lg:grid-cols-2 lg:px-8">
        <div className="max-w-xl">
          <h2 className="ges-h2 text-footer-bg-color">Compromiso y calidad garantizados</h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            Global Electric Services se compromete a ofrecer los mejores servicios al cliente y al mismo tiempo
            garantizar que sus sistemas eléctricos estén actualizados, sean seguros y eficientes. Cuando se trata de
            nuestros servicios de instalación, mantenimiento y reparación eléctricos, prometemos brindar soluciones de
            alta calidad a través de nuestro personal profesional y calificado.
          </p>
          <NavLink to="/contact" className="ges-btn ges-focus mt-9">
            Solicitar cotización
          </NavLink>
        </div>

        {/* Decorative image grid */}
        <div aria-hidden="true" className="pointer-events-none grid grid-cols-3 gap-3 sm:gap-5">
          {columns.map((column) => (
            <div key={column.images[0]} className={`photo-column flex flex-col gap-3 sm:gap-5 ${column.className}`}>
              {column.images.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  width={352}
                  height={512}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[11/16] w-full rounded-sm object-cover"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
