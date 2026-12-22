import {
  ClockIcon,
  BanknotesIcon,
  CheckBadgeIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline'
import banner2 from '../assets/img/banner-2.webp'

const reasons = [
  { name: 'Precios accesibles', icon: BanknotesIcon },
  { name: 'Técnicos calificados y certificados', icon: CheckBadgeIcon },
  { name: 'Tiempo de proyectos garantizados', icon: ClockIcon },
  { name: 'Cotizaciones gratuitas y detalladas', icon: DocumentTextIcon },
]

export const WhyUs = () => {
  return (
    <section className="grid bg-footer-bg-color text-white lg:grid-cols-2">
      <img
        src={banner2}
        alt="Técnico de GES trabajando en un transformador de una subestación"
        width={1244}
        height={933}
        loading="lazy"
        decoding="async"
        className="h-72 w-full object-cover sm:h-96 lg:h-full"
      />
      <div className="px-6 py-16 sm:px-10 sm:py-24 lg:max-w-[40rem] lg:pl-16 lg:pr-8">
        <h2 className="ges-h2">¿Por qué elegirnos?</h2>
        <p className="mt-6 text-lg leading-relaxed text-slate-300">
          Global Electric Services ofrece un conjunto completo de servicios eléctricos en El Salvador, al servicio de
          la gente con soluciones profesionales entregadas por nuestros técnicos certificados y autorizados. Así es
          como nos diferenciamos de otros servicios eléctricos en la zona.
        </p>
        <ul className="mt-10 divide-y divide-white/15 border-y border-white/15">
          {reasons.map((reason) => (
            <li key={reason.name} className="flex items-center gap-4 py-4 text-lg font-medium">
              <reason.icon className="h-7 w-7 flex-none text-global-main-color" aria-hidden="true" />
              {reason.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
