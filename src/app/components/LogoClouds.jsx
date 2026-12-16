import cumminsLogo from '../assets/svg/cummins.svg'
import comap from '../assets/img/comap-logo.webp'
import huawei from '../assets/img/huawei.webp'
import kohler from '../assets/img/kohler.png'
import leroy from '../assets/img/leroy.png'
import flir from '../assets/svg/flir.svg'
import victron from '../assets/img/victron.webp'

// Same brands as the "Catálogo GES 2026" (page 6, "Trabajamos con las mejores marcas").
const brands = [
  { name: 'Cummins', src: cumminsLogo, width: 158, height: 146, className: 'h-14 w-28 sm:w-32' },
  { name: 'ComAp', src: comap, width: 998, height: 252 },
  { name: 'Huawei', src: huawei, width: 256, height: 261, className: 'h-14 w-28 sm:w-32' },
  { name: 'Leroy-Somer', src: leroy, width: 158, height: 48 },
  { name: 'Kohler', src: kohler, width: 158, height: 48 },
  { name: 'FLIR', src: flir, width: 1500, height: 525 },
  { name: 'Victron Energy', src: victron, width: 432, height: 84, className: 'h-10 w-36 sm:w-44' },
]

export const LogoClouds = () => {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-3xl font-thin leading-8 text-gray-900">
          Trabajamos con las mejores marcas mundiales de equipos eléctricos.
        </h2>
        <ul className="mx-auto mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-10">
          {brands.map((brand) => (
            <li key={brand.name}>
              <img
                className={`${brand.className ?? 'h-10 w-28 sm:w-32'} object-contain`}
                src={brand.src}
                alt={brand.name}
                width={brand.width}
                height={brand.height}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
