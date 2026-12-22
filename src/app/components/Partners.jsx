import asamblea from '../assets/img/partners/asamblea2.png'
import canal12 from '../assets/img/partners/canal12.webp'
import cuscatlan from '../assets/img/partners/cuscatlan.svg'
import hospitalElSalvador from '../assets/img/partners/hospital_el_salvador.png'
import kinetika from '../assets/img/partners/kinetica.jpg'
import lido from '../assets/img/partners/lido.jpg'
import mopt from '../assets/img/partners/mopt2.png'
import plazaMerliot from '../assets/img/partners/plaza-merliot.png'
import unicomer from '../assets/img/partners/unicomer2.jpg'

// Same clients and order as the "Catálogo GES 2026" (page 6, "Aliados que confían en nosotros").
const partners = [
  { name: 'Plaza Merliot', src: plazaMerliot },
  { name: 'Unicomer', src: unicomer },
  { name: 'Banco Cuscatlán', src: cuscatlan },
  { name: 'Asamblea Legislativa', src: asamblea },
  { name: 'Hospital El Salvador', src: hospitalElSalvador },
  { name: 'Lido', src: lido },
  { name: 'Kinetika', src: kinetika },
  { name: 'Canal 12', src: canal12 },
  { name: 'Ministerio de Obras Públicas', src: mopt },
]

export const Partners = () => {
  return (
    <section className="border-t border-gray-200 bg-white py-20 sm:py-24" aria-labelledby="partners-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 id="partners-heading" className="ges-h2 text-footer-bg-color">
          Aliados que confían en nosotros
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-gray-600">
          Instituciones y empresas líderes que han elegido nuestros servicios eléctricos.
        </p>
        <ul className="mt-12 grid grid-cols-3 items-center gap-x-6 gap-y-10 sm:gap-x-12 lg:grid-cols-5 lg:gap-y-14">
          {partners.map(({ name, src }) => (
            <li key={name}>
              <img
                src={src}
                alt={`Logo ${name}`}
                className="h-12 w-full object-contain sm:h-16"
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
