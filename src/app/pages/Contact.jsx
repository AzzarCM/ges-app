import { ContactFields } from '../components/ContactForm'
import { Footer } from '../components/Footer'
import { Seo } from '../components/Seo'
import { PAGE_META } from '@/lib/site'

const phones = [
  { label: '+503 7676-5329', number: '50376765329' },
  { label: '+503 7297-3572', number: '50372973572' },
  { label: '+503 7675-4943', number: '50376754943' },
]

const emails = [
  'ventas@globalelectricsv.com',
  'proyectos@globalelectricsv.com',
  'gerencia@globalelectricsv.com',
  'admon@globalelectricsv.com',
]

export const Contact = () => {
  return (
    <div>
      <Seo {...PAGE_META.contact} />
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-16 px-6 py-16 sm:py-24 lg:grid-cols-2 lg:px-8">
        <div>
          <h1 className="ges-display text-4xl font-semibold leading-tight text-footer-bg-color sm:text-5xl">
            Póngase en contacto con nuestros técnicos expertos
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            ¿Busca instalaciones o reparaciones eléctricas generales o busca un servicio eléctrico profesional?
            Los expertos de confianza de GES pueden ayudarle.
          </p>
          <dl className="mt-12 grid gap-x-10 gap-y-8 text-gray-600 sm:grid-cols-2">
            <div className="border-t-2 border-global-main-color pt-4">
              <dt className="font-semibold text-footer-bg-color">WhatsApp</dt>
              <dd className="mt-2">
                <ul className="space-y-2">
                  {phones.map(({ label, number }) => (
                    <li key={number}>
                      <a href={`https://wa.me/${number}`} target="_blank" rel="noreferrer" className="ges-link ges-focus">{label}</a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="border-t-2 border-global-main-color pt-4">
              <dt className="font-semibold text-footer-bg-color">Correo</dt>
              <dd className="mt-2">
                <ul className="space-y-2">
                  {emails.map((email) => (
                    <li key={email}>
                      <a href={`mailto:${email}`} className="ges-link ges-focus">{email}</a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="border-t-2 border-global-main-color pt-4">
              <dt className="font-semibold text-footer-bg-color">Dirección</dt>
              <dd className="mt-2 leading-relaxed">
                Final Calle San Salvador Poniente lote #3 Colonia Quezaltepec, Santa Tecla
              </dd>
            </div>
            <div className="border-t-2 border-global-main-color pt-4">
              <dt className="font-semibold text-footer-bg-color">Horario</dt>
              <dd className="mt-2 leading-relaxed">Nos encontramos disponibles 24/7</dd>
            </div>
          </dl>
        </div>
        <section aria-labelledby="form-heading" className="h-fit bg-gray-100 p-6 sm:p-10">
          <h2 id="form-heading" className="ges-display mb-8 text-2xl font-semibold text-footer-bg-color">Envíanos un mensaje</h2>
          <ContactFields />
        </section>
      </div>
      <Footer/>
    </div>
  )
}
