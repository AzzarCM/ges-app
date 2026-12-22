import { TeamSection } from '../components/TeamSection'
import { MissionVision } from '../components/MissionVision'
import banner3 from '../assets/img/banner-3.webp'
import { Footer } from '../components/Footer'
import { Seo } from '../components/Seo'
import { PAGE_META } from '@/lib/site'
import { Link } from 'react-router-dom'
import { useParallax } from '@/lib/useParallax'
import equipoGes from '../assets/img/eventos/equipo-ges.webp'

const values = [
  {
    name: 'Flexibles',
    text: 'Porque nos adaptamos al tamaño del proyecto, “No hay trabajo pequeño ni trabajo grande”, y porque también nos adaptamos a los requerimientos del cliente, con soluciones rentables siguiendo las normas de construcción locales e internacionales.',
  },
  {
    name: 'Integrales',
    text: 'Porque ejecutamos soluciones completas, incluyendo las mejores prácticas de ingeniería, tomando en cuenta a nuestros clientes y personal técnico.',
  },
  {
    name: 'Comprometidos',
    text: 'Entendemos que su tiempo es valioso. Es por eso que nuestros técnicos profesionales se aseguran de que cualquier reparación o instalación se complete con prontitud.',
  },
  {
    name: 'Seguridad',
    text: 'Rigor técnico para proteger la integridad de las personas y los activos en cada intervención.',
  },
]

export const About = () => {
  const heroImage = useParallax()

  return (
    <div>
      <Seo {...PAGE_META.about} />
      <div className="bg-footer-bg-color text-white">
        <div className="h-80 overflow-hidden sm:h-[30rem] lg:h-[38rem]">
          <img
            ref={heroImage}
            src={equipoGes}
            alt="Equipo de Global Electric Services reunido al aire libre"
            width={1280}
            height={960}
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_55%] will-change-transform"
          />
        </div>
        <div className="ges-on-dark relative border-t-2 border-global-main-color bg-footer-bg-color">
          <div className="mx-auto grid max-w-7xl items-end gap-x-16 gap-y-6 px-6 py-12 lg:grid-cols-2 lg:px-8 lg:py-16">
            <h1 className="ges-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">¿Quiénes somos?</h1>
            <div>
              <p className="max-w-xl text-lg leading-relaxed text-slate-300">
                Conoce más sobre nuestra historia y el equipo de profesionales que conforman la empresa.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link to="/contact" className="ges-btn ges-focus">Contacto</Link>
                <Link to="/about#team" className="ges-focus font-medium underline decoration-global-main-color decoration-2 underline-offset-4 hover:text-global-main-color">
                  Conoce a nuestro equipo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
            <div className="max-w-xl">
              <h2 className="ges-h2 text-footer-bg-color">Más de 30 años de experiencia en energía eléctrica</h2>
              <p className="mt-6 text-xl leading-relaxed text-footer-bg-color">
                Ofrecemos soluciones flexibles e integrales de ingeniería, suministro y construcción,
                incluyendo servicio de mantenimiento en media y baja tensión.
              </p>
              <p className="mt-6 leading-relaxed text-gray-600">
                Aquí en GES somos un grupo de profesionales con más de 30 años de experiencia en el área y liderazgo en el respaldo de energía eléctrica.
                Iniciamos operaciones en El Salvador de manera esbelta, hemos experimentado cambios constantes, adaptándonos a los requerimientos de los clientes,
                a las exigencias del mercado y situaciones globales. Esto nos ha llevado a desarrollar proyectos de gran envergadura a nivel nacional y regional,
                ejecutándolos en tiempo y presupuesto.
              </p>
            </div>
            <img
              className="aspect-[4/3] w-full rounded-sm object-cover"
              src={banner3}
              alt="Equipo de Global Electric Services en sesión de capacitación"
              width={970}
              height={605}
              loading="lazy"
              decoding="async"
            />
          </div>

          <h2 className="ges-h2 mt-24 text-footer-bg-color">Nuestros valores</h2>
          <dl className="mt-10 grid gap-x-16 gap-y-10 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value.name} className="border-t-2 border-global-main-color pt-4">
                <dt className="text-lg font-semibold text-footer-bg-color">{value.name}</dt>
                <dd className="mt-2 max-w-prose leading-relaxed text-gray-600">{value.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-14 max-w-3xl text-lg leading-relaxed text-gray-600">
            En GES trabajamos cada día para fortalecer la confianza de nuestros clientes con
            resultados medibles, cumplimiento de plazos y un acompañamiento cercano en cada fase del proyecto.
            Si desea conocer cómo podemos apoyar su operación, nuestro equipo está listo para escuchar sus
            necesidades y proponer la solución adecuada.
          </p>
        </div>
      </section>
      <MissionVision />
      <TeamSection/>
      <Footer/>
    </div>
  )
}
