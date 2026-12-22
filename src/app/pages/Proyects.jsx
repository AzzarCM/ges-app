import { TestimonialCard } from '../components/TestimonialCard'
import { Partners } from '../components/Partners'
import { PageHero } from '../components/PageHero'
import { Footer } from '../components/Footer'
import { Seo } from '../components/Seo'
import { PAGE_META } from '@/lib/site'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { useParallax } from '@/lib/useParallax'

import comap1 from '../assets/img/websupervisor.png'
import comap2 from '../assets/img/comap1.webp'
import linea1 from '../assets/img/linea1.webp'
import capacitor1 from '../assets/img/capacitor.webp'
import capacitor2 from '../assets/img/capacitor2.webp'
import alimentadores1 from '../assets/img/alimentadores1.png'
import lido1 from '../assets/img/lido1.webp'
import lido2 from '../assets/img/lido2.webp'
import hilasal1 from '../assets/img/hilasal1.webp'
import hilasal2 from '../assets/img/hilasal2.webp'
import hilasal3 from '../assets/img/hilasal3.webp'
import hilasal4 from '../assets/img/hilasal4.webp'
import asamblea1 from '../assets/img/asamblea1.webp'
import asamblea2 from '../assets/img/asamblea2.webp'
import asamblea3 from '../assets/img/asamblea3.webp'
import asamblea4 from '../assets/img/asamblea4.webp'
import cabana1 from '../assets/img/cabana1.webp'
import cabana2 from '../assets/img/cabana2.webp'
import cabana3 from '../assets/img/cabana3.webp'
import cabana4 from '../assets/img/cabana4.webp'
import hospital1 from '../assets/img/hospital1.webp'
import hospital2 from '../assets/img/hospital2.webp'
import hospital3 from '../assets/img/hospital3.webp'
import hospital4 from '../assets/img/hospital4.webp'
import proyectsHeroBanner from '../assets/img/banner-2.webp'

const projects = [
  {
    id: 'hospital',
    title: 'Remodelación de subestación eléctrica e instalación de un generador de emergencia',
    paragraphs: [
      'Se realizó la remodelación de la subestación eléctrica y la instalación de un generador de emergencia en el Hospital General de El Salvador.',
    ],
    images: [
      { src: hospital1, alt: 'Transformador con acometida de cables en la subestación remodelada del Hospital General de El Salvador' },
      { src: hospital2, alt: 'Conexión de cables de media tensión al transformador de la subestación' },
      { src: hospital3, alt: 'Técnico de GES instalando el tablero del generador de emergencia' },
      { src: hospital4, alt: 'Técnico de GES ponchando terminales de cable con herramienta hidráulica' },
    ],
  },
  {
    id: 'cabana',
    title: 'Mantenimiento a subestación y línea primaria',
    paragraphs: [
      'Mantenimiento a subestación y línea primaria en Ingenio La Cabaña.',
    ],
    images: [
      { src: cabana1, alt: 'Liniero de GES dando mantenimiento a la línea primaria en Ingenio La Cabaña' },
      { src: cabana2, alt: 'Técnico revisando transformador con ventilación forzada en la subestación' },
      { src: cabana3, alt: 'Mantenimiento de celda de media tensión en la subestación de Ingenio La Cabaña' },
      { src: cabana4, alt: 'Estructura de subestación con seccionadores de media tensión' },
    ]

  },

  {
    id: 'asamblea',
    title: 'Instalación de transferencia automática para planta de emergencia',
    paragraphs: [
      'Instalación de transferencia automática para planta de emergencia en la Asamblea Legislativa.',
    ],
    images: [
      { src: asamblea1, alt: 'Tablero de transferencia automática instalado en la Asamblea Legislativa' },
      { src: asamblea2, alt: 'Interior del tablero de transferencia con interruptores y contactores' },
      { src: asamblea3, alt: 'Controlador de la transferencia automática para planta de emergencia' },
      { src: asamblea4, alt: 'Canalización de cables de la transferencia automática' },
    ]
  },

  {
    id: 'hilasal',
    title: 'Reemplazo e instalación de acometida de media tensión de 35 kV',
    paragraphs: [
      'Reemplazo e instalación de acometida de media tensión de 35 kV en Hilasal.',
      'Instalación de transferencias y más de 300 metros de cableado eléctrico.'
    ],
    images: [
      { src: hilasal1, alt: 'Terminales de media tensión 35 kV instalados en celda de Hilasal' },
      { src: hilasal2, alt: 'Técnico de GES conectando terminales de media tensión 35 kV' },
      { src: hilasal3, alt: 'Ponchado de conectores para la acometida de media tensión' },
      { src: hilasal4, alt: 'Acometida de media tensión 35 kV terminada en celda' },
    ],
  },
  {
    id: 'lido',
    title: 'Instalación de planta de generación y respaldo de energía',
    paragraphs: [
      'Instalación de planta de generación y respaldo de energía en Alimvasa (Lido).',
      'Se entregaron memorias de cálculo, cuadros de carga, diagramas unifilares y detalles constructivos. Se instalaron generadores de 1000 kVA.',
    ],
    images: [
      { src: lido1, alt: 'Generador de 1000 kVA instalado para respaldo de energía en Alimvasa (Lido)' },
      { src: lido2, alt: 'Técnico de GES realizando conexiones del generador de respaldo' },
    ],
  },
  {
    id: 'hospital1',
    title: 'Monitoreo de sistemas eléctricos — hospital principal de El Salvador',
    paragraphs: [
      'Uno de los proyectos más emblemáticos de nuestra compañía ha sido la automatización de los sistemas primarios y de respaldo de uno de los hospitales más importantes de El Salvador: suministro, instalación y puesta en marcha del monitoreo de las instalaciones eléctricas.',
      'Se utilizó tecnología Single Gen-set Controllers de ComAp para sustituir los controles de los generadores y habilitar comunicación por internet y GSM.',
    ],
    images: [
      { src: comap1, contain: true, alt: 'Monitoreo remoto de generadores del hospital con ComAp WebSupervisor' },
      { src: comap2, alt: 'Controlador ComAp instalado en generador de emergencia' },
    ],
  },
  {
    id: 'morazan',
    title: 'Repotenciación de línea primaria y subestaciones — Morazán, El Salvador',
    paragraphs: [
      'Especialistas en trabajos de media tensión: suministro de energía al sistema de bombeo del cliente. Diseño, suministro, instalación y puesta en marcha a cargo de nuestro equipo técnico e ingeniería.',
      'Instalaciones según normativa nacional e internacional: línea en media tensión de 1,2 km, cinco subestaciones en delta abierta (2×37,5 kVA cada una), baja tensión y control de bombas por subestación.',
    ],
    images: [
      { src: linea1, alt: 'Montaje de línea primaria de media tensión con grúa en Morazán' },
    ],
  },
  {
    id: 'lapaz',
    title: 'Subestación y banco de capacitores — La Paz, El Salvador',
    paragraphs: [
      'Suministro de energía a bodega en recinto fiscal, corrección del factor de potencia con banco de capacitores e instalación de extractores para control térmico.',
      'Ingeniería para dimensionar subestación, conductores y protecciones; la bodega almacena medicamentos que requieren refrigeración.',
    ],
    images: [
      { src: capacitor1, alt: 'Banco de capacitores para corrección del factor de potencia' },
      { src: capacitor2, alt: 'Bodega en recinto fiscal de La Paz alimentada por la nueva subestación' },
    ],
  },
  {
    id: 'honduras',
    title: 'Ingeniería de detalle — alimentadores de cuartos fríos, Aeropuerto San Pedro Sula, Honduras',
    paragraphs: [
      'Ingeniería de detalle para alimentadores de cámaras refrigerantes en el aeropuerto de San Pedro Sula.',
      'Se entregaron memorias de cálculo, cuadros de carga, diagramas unifilares y detalles constructivos. El cliente ya nos había encargado un montaje similar en el Aeropuerto Monseñor Romero, El Salvador.',
    ],
    images: [
      { src: alimentadores1, contain: true, alt: 'Diagrama de alimentadores para cuartos fríos del Aeropuerto de San Pedro Sula' },
    ],
  }
]

function ProjectCarousel({ title, images }) {
  return (
    <Carousel opts={{ align: 'start', loop: true }} aria-label={`Fotos: ${title}`}>
      <CarouselContent className="-ml-0">
        {images.map(({ src, alt, contain }) => (
          <CarouselItem key={alt} className="basis-full pl-0">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              className={`aspect-[4/5] w-full rounded-sm bg-gray-100 ${contain ? 'object-contain' : 'object-cover'}`}
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      {images.length > 1 && (
        <>
          <CarouselPrevious aria-label="Foto anterior" className="bottom-3 left-auto right-14 top-auto size-10 translate-y-0 rounded-sm border-0 bg-white text-footer-bg-color hover:bg-global-main-color" />
          <CarouselNext aria-label="Foto siguiente" className="bottom-3 right-3 top-auto size-10 translate-y-0 rounded-sm border-0 bg-white text-footer-bg-color hover:bg-global-main-color" />
        </>
      )}
    </Carousel>
  )
}

export const Proyects = () => {
  const heroImage = useParallax()

  return (
    <div>
      <Seo {...PAGE_META.projects} />
      <PageHero
        title="Casos de éxito"
        text="Estándares en servicios eléctricos comerciales e industriales con soluciones profesionales y confiables."
        image={proyectsHeroBanner}
        imageRef={heroImage}
      />
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-16 px-6 py-20 sm:grid-cols-2 sm:py-28 lg:grid-cols-3 lg:px-8">
        {projects.map(({ id, title, paragraphs, images }) => (
          <article key={id} id={id}>
            <ProjectCarousel title={title} images={images} />
            <h2 className="ges-display mt-6 text-xl font-semibold leading-snug text-footer-bg-color">{title}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-gray-600">
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
      <TestimonialCard />
      <Partners />
      <Footer />
    </div>
  )
}
