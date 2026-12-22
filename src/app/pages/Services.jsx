/* eslint-disable react/prop-types -- project does not use the prop-types package */
import { useRef } from 'react'
import './css/custom_home.css'
import { PageHero } from '../components/PageHero'
import { Footer } from '../components/Footer'
import { Seo } from '../components/Seo'
import { PAGE_META } from '@/lib/site'
import { SERVICES } from '@/lib/services'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { useParallax } from '@/lib/useParallax'
import servicesHeroBanner from '../assets/img/cover-servicios1.webp'
// 01 Ingeniería y estudios especializados
import ingDisenoPlanos from '../assets/img/ingenieria-diseno-planos.webp'
import ingPlano from '../assets/img/ing1.jpg'
import ingCad from '../assets/img/ing3.png'
import ingSubestacion from '../assets/img/ing4.webp'
// 02 Media tensión y subestaciones
import mtEquipo from '../assets/img/servicios-media-tension-equipo.webp'
import mtVistaAerea from '../assets/img/subestacion-vista-aerea.webp'
import mtEstructura from '../assets/img/subestacion-estructura.webp'
import mtLinea from '../assets/img/ing2.webp'
// 03 Pruebas y puesta en servicio
import pruebasTablero from '../assets/img/pruebas-tablero.webp'
import pruebasPinza from '../assets/img/medidor_1.webp'
import pruebasAnalizador from '../assets/img/medicion3.webp'
import pruebasCeldas from '../assets/img/constru4.webp'
// 04 Energía solar y sistemas híbridos
import solarLimpieza from '../assets/img/solar-limpieza-paneles.webp'
import solarTecho from '../assets/img/renovables1.webp'
import solarInversores from '../assets/img/renovables3.webp'
import solarBaterias from '../assets/img/renovables4.jpg'
// 05 Generación de respaldo y microredes
import respaldoInstalacion from '../assets/img/generador-instalacion.webp'
import respaldoInspeccion from '../assets/img/planta_1.webp'
import respaldoMantenimiento from '../assets/img/mantenimiento2.webp'
import respaldoTanque from '../assets/img/constru3.webp'
// 06 Automatización, control y monitoreo
import autoCapacitores from '../assets/img/banco-capacitores.webp'
import autoControlador from '../assets/img/comap1.webp'
import autoTableroCapacitor from '../assets/img/capacitor.webp'
import autoWebSupervisor from '../assets/img/websupervisor.png'
// 07 Mantenimiento y diagnóstico
import mantRefrigerante from '../assets/img/mantenimiento-refrigerante.webp'
import mantTermografia from '../assets/img/flir_1.webp'
import mantCeldas from '../assets/img/mantenimiento1.webp'
import mantTransformador from '../assets/img/transformador-equipo.webp'
// 08 Proyectos llave en mano y suministro
import proyCuarto from '../assets/img/constru1.webp'
import proyCanalizacion from '../assets/img/constru2.webp'
import proyTableros from '../assets/img/tablero_1.webp'
import proyPlanta from '../assets/img/planta_2.webp'

// Content follows the "Catálogo GES 2026" (services 01–08, same order and names).
// Section ids are the anchors linked from the navbar and the home hero (see src/lib/services.js).
const CONTENT = {
  ingenieria: {
    intro:
      'Diseño, evaluación y representación técnica para que cada instalación cumpla con la normativa y con lo que su operación necesita.',
    items: [
      { name: 'Diseño eléctrico', description: 'Diseño de instalaciones, revisión de ingeniería y memorias de cálculo.' },
      { name: 'Calidad de energía y auditorías', description: 'Análisis de calidad de energía y auditorías energéticas para detectar pérdidas y oportunidades de ahorro.' },
      { name: 'Ingeniería del propietario', description: 'Representación técnica del cliente durante el diseño, la compra y la ejecución del proyecto.' },
      { name: 'Distribuidoras y trámites OIA', description: 'Gestiones con las distribuidoras y trámites OIA para la aprobación y conexión de sus instalaciones.' },
    ],
    photos: [
      { src: ingDisenoPlanos, alt: 'Ingeniero de GES revisando planos eléctricos y un diseño en computadora' },
      { src: ingPlano, alt: 'Plano de diseño eléctrico con diagrama de protecciones de un tablero' },
      { src: ingCad, alt: 'Diagrama de control eléctrico elaborado en software de diseño CAD' },
      { src: ingSubestacion, alt: 'Ingenieros de GES inspeccionando una subestación unitaria' },
    ],
  },
  'media-tension': {
    intro:
      'Instalación, montaje y puesta en servicio de redes de media tensión y subestaciones, desde obra nueva hasta ampliaciones.',
    items: [
      { name: 'Líneas de media tensión', description: 'Instalación de líneas, empalmes, terminales y sus pruebas.' },
      { name: 'Celdas y transformadores', description: 'Montaje y puesta en servicio de celdas, interruptores y transformadores.' },
      { name: 'Subestaciones', description: 'Obra nueva, ampliación y mantenimiento de subestaciones.' },
    ],
    photos: [
      { src: mtEquipo, alt: 'Equipo de GES trabajando en las celdas de media tensión de una subestación' },
      { src: mtVistaAerea, alt: 'Vista aérea de técnicos de GES junto a un transformador de potencia en una subestación' },
      { src: mtEstructura, alt: 'Técnicos de GES sobre la estructura metálica de una subestación de media tensión' },
      { src: mtLinea, alt: 'Línea de distribución eléctrica con banco de transformadores en poste' },
    ],
  },
  pruebas: {
    intro:
      'Verificamos cada equipo antes de energizarlo y entregamos un informe técnico con los resultados de las pruebas.',
    items: [
      { name: 'Aislamiento y rigidez dieléctrica', description: 'Medición de la resistencia de aislamiento y de la rigidez dieléctrica de cables, equipos e instalaciones.' },
      { name: 'Transformadores', description: 'Pruebas de relación de transformación (TTR) y de resistencia de devanados.' },
      { name: 'Interruptores', description: 'Verificación y resistencia de contactos en interruptores y seccionadores.' },
      { name: 'Protecciones y automatismos', description: 'Pruebas funcionales de protecciones, relés y automatismos.' },
      { name: 'Commissioning', description: 'Puesta en servicio, energización controlada e informes técnicos.' },
    ],
    photos: [
      { src: pruebasTablero, alt: 'Técnico de GES midiendo con pinza amperimétrica dentro de un tablero eléctrico' },
      { src: pruebasPinza, alt: 'Medición de corriente con pinza amperimétrica en tablero eléctrico' },
      { src: pruebasAnalizador, alt: 'Analizador de redes mostrando mediciones de variables eléctricas' },
      { src: pruebasCeldas, alt: 'Celdas eléctricas y tablero de transferencia listos para su puesta en servicio' },
    ],
  },
  'energias-renovables': {
    intro:
      'Sistemas fotovoltaicos diseñados para su consumo, solos o combinados con baterías y generación convencional.',
    items: [
      { name: 'Diseño fotovoltaico a medida', description: 'Dimensionamiento del sistema según el consumo y el espacio disponible de cada instalación.' },
      { name: 'Sistemas híbridos', description: 'Integración de paneles solares, baterías y generación convencional.' },
      { name: 'Almacenamiento de energía', description: 'Baterías para respaldo e independencia energética de sistemas fotovoltaicos.' },
      { name: 'Trámites y regulación', description: 'Gestiones ante las distribuidoras, la DGHM y los organismos reguladores.' },
    ],
    photos: [
      { src: solarLimpieza, alt: 'Técnicos de GES limpiando paneles solares instalados sobre un techo' },
      { src: solarTecho, alt: 'Paneles solares fotovoltaicos instalados sobre techo' },
      { src: solarInversores, alt: 'Inversores fotovoltaicos montados en estructura de paneles solares' },
      { src: solarBaterias, alt: 'Cuarto de inversores y banco de baterías para almacenamiento de energía' },
    ],
  },
  'generacion-respaldo': {
    intro:
      'Plantas de emergencia y microredes para que su operación siga funcionando cuando falla el suministro de la red.',
    items: [
      { name: 'Grupos electrógenos industriales', description: 'Suministro e instalación de plantas de emergencia.' },
      { name: 'Transferencia y sincronización', description: 'Transferencias automáticas, sincronización y control de plantas.' },
      { name: 'Microredes', description: 'Integración de generación convencional y renovable en un mismo sistema.' },
    ],
    photos: [
      { src: respaldoInstalacion, alt: 'Técnicos de GES instalando un grupo electrógeno con cabina insonorizada' },
      { src: respaldoInspeccion, alt: 'Técnicos de GES inspeccionando un generador de respaldo de energía' },
      { src: respaldoMantenimiento, alt: 'Mantenimiento preventivo a planta de emergencia' },
      { src: respaldoTanque, alt: 'Tanque de combustible de 600 galones para planta de emergencia' },
    ],
  },
  automatizacion: {
    intro:
      'Control y monitoreo en tiempo real de su sistema eléctrico. Trabajamos con tecnología ComAp: controladores para grupos electrógenos, paralelismo, sincronización y microredes.',
    items: [
      { name: 'SCADA y monitoreo energético', description: 'Supervisión del sistema eléctrico y del consumo de energía en tiempo real.' },
      { name: 'Automatización industrial', description: 'Automatización y control de procesos.' },
      { name: 'Factor de potencia', description: 'Corrección del factor de potencia con bancos de capacitores.' },
      { name: 'Controladores ComAp', description: 'Control de grupos electrógenos, paralelismo y microredes, con monitoreo remoto.' },
    ],
    photos: [
      { src: autoCapacitores, alt: 'Técnico de GES midiendo un banco de capacitores para corrección del factor de potencia' },
      { src: autoControlador, alt: 'Controlador ComAp InteliATS de una transferencia automática' },
      { src: autoTableroCapacitor, alt: 'Tablero de control con contactores y capacitor' },
      { src: autoWebSupervisor, alt: 'Plataforma de monitoreo remoto de generadores ComAp WebSupervisor' },
    ],
  },
  mantenimiento: {
    intro: 'Mantenimiento preventivo y correctivo, con servicio de emergencia 24/7 los 365 días del año.',
    items: [
      { name: 'Mantenimiento preventivo', description: 'Rutinas programadas para equipos y subestaciones que reducen fallas y alargan su vida útil.' },
      { name: 'Mantenimiento correctivo', description: 'Reparación de fallas en sistemas industriales y restablecimiento de la operación.' },
      { name: 'Termografía', description: 'Inspección infrarroja, sin contacto, para identificar puntos de calentamiento anormal.' },
      { name: 'Diagnóstico de fallas', description: 'Inspección técnica especializada para encontrar el origen de una falla.' },
    ],
    photos: [
      { src: mantRefrigerante, alt: 'Técnico de GES agregando refrigerante durante el mantenimiento preventivo de un equipo' },
      { src: mantTermografia, alt: 'Termografía infrarroja de un tablero eléctrico para detectar puntos calientes' },
      { src: mantCeldas, alt: 'Técnico de GES dando mantenimiento a celdas de media tensión' },
      { src: mantTransformador, alt: 'Técnicos de GES trabajando en las conexiones de un transformador' },
    ],
  },
  'proyectos-llave-en-mano': {
    intro:
      'Nos encargamos del proyecto completo, con responsabilidad técnica y comercial de principio a fin. También ejecutamos por partidas o a precios unitarios, según lo que el proyecto requiera.',
    steps: ['Ingeniería', 'Suministro', 'Instalación', 'Integración', 'Supervisión', 'Puesta en marcha'],
    note:
      'Para el suministro trabajamos con fabricantes y distribuidores de marcas reconocidas, y verificamos la calidad, los tiempos de entrega, las garantías y las certificaciones de origen de cada equipo.',
    photos: [
      { src: proyCuarto, alt: 'Cuarto eléctrico construido con estructura metálica y canalizaciones' },
      { src: proyCanalizacion, alt: 'Canalización eléctrica y tablero instalados bajo estructura metálica' },
      { src: proyTableros, alt: 'Técnicos instalando tableros y material eléctrico' },
      { src: proyPlanta, alt: 'Equipo de GES en la maniobra de instalación de una planta de emergencia' },
    ],
  },
}

const ServiceSection = ({ service, content, reversed }) => (
  <section
    id={service.id}
    className='ges-service relative grid grid-cols-1 gap-x-24 gap-y-10 pb-20 pl-14 pr-6 sm:pb-28 lg:grid-cols-2 lg:px-8'
  >
    <span aria-hidden='true' className={`ges-tap ${reversed ? '' : 'ges-tap-left'}`} />
    {/* old anchors (before the 2026 catalog) still land on the right section */}
    {service.legacyIds?.map((id) => (
      <span key={id} id={id} aria-hidden='true' className='sr-only' />
    ))}
    <div className={reversed ? 'lg:order-2' : undefined}>
      <h2 className='ges-h2 text-footer-bg-color'>{service.title}</h2>
      <p className='mt-4 max-w-prose text-lg leading-relaxed text-gray-600'>{content.intro}</p>

      {content.items && (
        <dl className='mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2'>
          {content.items.map((item) => (
            <div key={item.name} className='border-t-2 border-global-main-color pt-4'>
              <dt className='font-semibold text-gray-900'>{item.name}</dt>
              <dd className='mt-1.5 leading-relaxed text-gray-600'>{item.description}</dd>
            </div>
          ))}
        </dl>
      )}

      {content.steps && (
        <ol className='mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3'>
          {content.steps.map((step, i) => (
            <li key={step} className='flex items-baseline gap-2 border-t-2 border-global-main-color pt-3'>
              <span className='text-sm font-semibold text-gray-500'>{i + 1}.</span>
              <span className='font-semibold text-gray-900'>{step}</span>
            </li>
          ))}
        </ol>
      )}

      {content.note && <p className='mt-8 max-w-prose leading-relaxed text-gray-600'>{content.note}</p>}
    </div>

    <div className={`grid grid-cols-2 content-start gap-3 sm:gap-4 ${reversed ? 'lg:order-1' : ''}`}>
      {content.photos.map((photo) => (
        <img
          key={photo.alt}
          src={photo.src}
          alt={photo.alt}
          loading='lazy'
          decoding='async'
          className='aspect-square w-full rounded-sm bg-gray-100 object-cover'
        />
      ))}
    </div>
  </section>
)

export const Services = () => {
  const heroImage = useParallax()
  const line = useRef(null)

  // The bus is energized as the page scrolls: the amber conductor follows the reading position
  // and each service's breaker closes when the conductor reaches it.
  useGSAP(() => {
    const sections = gsap.utils.toArray('.ges-service')
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        '.ges-line-live',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: line.current, start: 'top 60%', end: 'bottom 60%', scrub: true },
        },
      )
      sections.forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top+=26 60%', // the breaker sits 26px below the section's top
          onEnter: () => section.classList.add('is-live'),
          onLeaveBack: () => section.classList.remove('is-live'),
        })
      })
    })
    mm.add('(prefers-reduced-motion: reduce)', () => {
      sections.forEach((section) => section.classList.add('is-live'))
    })
  }, { scope: line })

  return (
    <div>
      <Seo {...PAGE_META.services} />
      <PageHero
        title='Nuestros servicios'
        text='Ingeniería, energía y mantenimiento especializado para industria, comercio, servicios públicos y gobierno en El Salvador y Centroamérica.'
        image={servicesHeroBanner}
        imageRef={heroImage}
      />
      <div className='bg-white pt-20 sm:pt-28'>
        <div ref={line} className='ges-line mx-auto max-w-7xl'>
          <span aria-hidden='true' className='ges-line-track' />
          <span aria-hidden='true' className='ges-line-live' />
          {SERVICES.map((service, i) => (
            <ServiceSection key={service.id} service={service} content={CONTENT[service.id]} reversed={i % 2 === 1} />
          ))}
        </div>
      </div>
      <Footer/>
    </div>
  )
}
