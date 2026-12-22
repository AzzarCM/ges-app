import './css/custom_home.css'
import { TestimonialCard } from '../components/TestimonialCard'
import { Partners } from '../components/Partners'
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
import { cn } from '@/lib/utils'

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
    title: 'Remodelación de subestación eléctrica e instalación de un generador de emergencia.',
    paragraphs: [
      'Remodelación de subestación eléctrica e instalación de un generador de emergencia.',
      'Se realizó la remodelación de la subestación eléctrica y la instalación de un generador de emergencia en el Hospital General de El Salvador',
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
      'Mantenimiento a subestación y línea primaria en Ingenio La Cabaña',
      'Se realizó el mantenimiento a la subestación y línea primaria',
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
      'Instalación de transferencia automática para planta de emergencia en la Asamblea Legislativa',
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
      'Reemplazo e instalación de acometida de media tensión de 35 kV en Hilasal',
      'Instalación de transferencias y más de 300 metros de cableado eléctrico'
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
      'Instalación de planta de generación y respaldo de energía en Alimvasa (Lido)',
      'Se entregaron memorias de cálculo, cuadros de carga, diagramas unifilares y detalles constructivos. Se instalaron generadores de 1000 kVA',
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
      { src: comap1, alt: 'Monitoreo remoto de generadores del hospital con ComAp WebSupervisor' },
      { src: comap2, alt: 'Controlador ComAp instalado en generador de emergencia' },
      { src: comap1, alt: 'Monitoreo remoto de generadores del hospital con ComAp WebSupervisor' },
      { src: comap1, alt: 'Monitoreo remoto de generadores del hospital con ComAp WebSupervisor' },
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
      { src: linea1, alt: 'Montaje de línea primaria de media tensión con grúa en Morazán' },
      { src: linea1, alt: 'Montaje de línea primaria de media tensión con grúa en Morazán' },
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
      { src: alimentadores1, alt: 'Diagrama de alimentadores para cuartos fríos del Aeropuerto de San Pedro Sula' },
      { src: alimentadores1, alt: 'Diagrama de alimentadores para cuartos fríos del Aeropuerto de San Pedro Sula' },
      { src: alimentadores1, alt: 'Diagrama de alimentadores para cuartos fríos del Aeropuerto de San Pedro Sula' },
      { src: alimentadores1, alt: 'Diagrama de alimentadores para cuartos fríos del Aeropuerto de San Pedro Sula' },
    ],
  }
]

function ProjectCarousel({ images, className }) {
  return (
    <Carousel
      className={cn('w-full', className)}
      opts={{ align: 'start', loop: true }}
    >
      <CarouselContent className="-ml-0">
        {images.map(({ src, alt }, i) => (
          <CarouselItem key={`${alt}-${i}`} className="pl-0 basis-full">
            <div className="overflow-hidden rounded-xl border border-border/60 bg-muted/30 aspect-[4/5] sm:aspect-[3/4]">
              <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        variant="outline"
        className="left-2 border-border/80 bg-background/90 shadow-sm"
      />
      <CarouselNext
        variant="outline"
        className="right-2 border-border/80 bg-background/90 shadow-sm"
      />
    </Carousel>
  )
}

function ProjectSection({ title, paragraphs, images, reverse }) {
  return (
    <section
      className={cn(
        'border-b border-border/40 last:border-b-0',
        'py-16 sm:py-20 lg:py-24'
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div
            className={cn(
              'space-y-5',
              reverse ? 'lg:order-2' : 'lg:order-1'
            )}
          >
            <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {title}
            </h2>
            <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className={reverse ? 'lg:order-1' : 'lg:order-2'}>
            <ProjectCarousel images={images} />
          </div>
        </div>
      </div>
    </section>
  )
}

export const Proyects = () => {
  return (
    <div className="bg-background text-foreground">
      <Seo {...PAGE_META.projects} />
      <header className="relative min-h-[20rem] overflow-hidden border-b border-border/40 sm:min-h-[24rem]">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={proyectsHeroBanner}
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-b from-black/50 via-black/55 to-black/65"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] !text-global-main-color drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
            Portafolio
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight !text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-4xl lg:text-5xl">
            Casos de éxito
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed !text-gray-100 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)] sm:text-lg">
            Estándares en servicios eléctricos comerciales e industriales con
            soluciones profesionales y confiables.
          </p>
        </div>
      </header>
      <Partners />
      <TestimonialCard />
     

      <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
        <p className="border-b border-border/40 pb-6 text-sm text-muted-foreground">
          Proyectos recientes
        </p>
      </div>

      {projects.map((project, index) => (
        <ProjectSection
          key={project.id}
          title={project.title}
          paragraphs={project.paragraphs}
          images={project.images}
          reverse={index % 2 === 1}
        />
      ))}

      <Partners />

      <Footer />
    </div>
  )
}
