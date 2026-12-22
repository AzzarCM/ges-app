import cristian from '../assets/img/cristian.png'

export const TestimonialCard = () => {
  return (
    <section className="ges-on-dark bg-footer-bg-color py-20 text-white sm:py-28">
      <figure className="mx-auto max-w-7xl px-6 lg:px-8">
        <blockquote className="ges-display max-w-5xl text-2xl font-medium leading-snug sm:text-3xl lg:text-4xl lg:leading-snug">
          <p>
            “Para nosotros el cliente va primero: escuchamos sus necesidades y acompañamos cada etapa con claridad y
            compromiso. Ejecutamos los proyectos con rigor y procesos alineados a estándares de clase mundial.”
          </p>
        </blockquote>
        <figcaption className="mt-10 flex items-center gap-4">
          <img
            className="h-16 w-16 rounded-full"
            src={cristian}
            alt="Cristian Mundo, Gerente General"
            loading="lazy"
            decoding="async"
          />
          <div>
            <div className="font-semibold">Cristian Mundo</div>
            <div className="text-slate-300">Gerente General</div>
          </div>
        </figcaption>
      </figure>
    </section>
  )
}
