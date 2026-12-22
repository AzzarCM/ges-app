import cover247 from '../assets/img/cover247.webp'

const features = [
  {
    name: 'Estimaciones',
    description:
      'Nuestros técnicos profesionales ofrecen presupuestos gratuitos donde escuchan sus requisitos y elaboran un plan de servicios que se alinea con su solicitud.',
  },
  {
    name: 'Reparaciones',
    description: 'Brindamos reparaciones eléctricas realizadas las 24 horas del día, los 7 días de la semana por nuestros técnicos autorizados y certificados.',
  },
  {
    name: 'Mantenimiento',
    description: 'Nuestros profesionales experimentados realizan un mantenimiento oportuno para garantizar que sus equipos y sistemas eléctricos funcionen de manera óptima.',
  },
]

export const EmergencyService = () => {
  return (
    <section className="bg-gray-100 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h2 className="ges-h2 text-footer-bg-color">Servicio de emergencia eléctrica 24/7</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
              Póngase en contacto con nuestros técnicos eléctricos de confianza para analizar las necesidades eléctricas
              que usted tenga y dejar que le ayuden a tomar las decisiones correctas. Llame para un presupuesto gratuito
              hoy.
            </p>
            <a href="tel:+50376765329" className="ges-btn ges-focus mt-9">
              Llamar al 7676-5329
            </a>
          </div>
          <img
            src={cover247}
            alt="Técnico de GES midiendo variables eléctricas en un tablero de control"
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-sm object-cover"
            width={1244}
            height={933}
          />
        </div>
        <dl className="mt-14 grid gap-x-10 gap-y-8 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.name} className="border-t-2 border-global-main-color pt-4">
              <dt className="text-lg font-semibold text-footer-bg-color">{feature.name}</dt>
              <dd className="mt-2 leading-relaxed text-gray-600">{feature.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
