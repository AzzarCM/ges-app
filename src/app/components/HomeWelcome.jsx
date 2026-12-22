import { useRef } from 'react'
import { Link } from 'react-router-dom'
import '../pages/css/custom_home.css'
import heroImage from '../assets/img/poste_1.webp'
import { SERVICES } from '@/lib/services'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'

// Services drawn as feeders hanging off a busbar, like a single-line (unifilar) diagram.
const feeders = SERVICES.map((service) => ({ label: service.short, to: `/services#${service.id}` }))

// The photo is a real <img> (not a CSS background) so the browser discovers it early
// and loads it with high priority: it is the Largest Contentful Paint element of the home page.
export const HomeWelcome = () => {
  const root = useRef(null)

  // Energizing sequence: the bus draws itself, then each breaker closes (flashes amber) and its
  // service appears, in order. The slogan and the buttons don't wait for it.
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add({ motion: MOTION_OK, horizontal: '(min-width: 1280px)' }, ({ conditions }) => {
      if (!conditions.motion) return
      const axis = conditions.horizontal ? 'scaleX' : 'scaleY'
      gsap
        .timeline({ delay: 0.2 })
        .from('.ges-source', { scale: 0, duration: 0.3, ease: 'back.out(2)' })
        .from('.ges-bus', { [axis]: 0, duration: 1.1, ease: 'power2.inOut' })
        .from('.ges-feeder', { opacity: 0, duration: 0.25, stagger: 0.09 }, 0.55)
        .from(
          '.ges-breaker',
          { backgroundColor: '#fcc26c', scale: 1.5, duration: 0.5, stagger: 0.09, clearProps: 'all' },
          0.55,
        )
    })
  }, { scope: root })

  return (
    <section ref={root} className='ges-hero ges-on-dark relative isolate overflow-hidden bg-footer-bg-color text-white'>
      <div className='grid lg:min-h-[calc(100svh-88px)] lg:grid-cols-12'>
        <div className='relative h-72 sm:h-96 lg:order-2 lg:col-span-5 lg:h-auto xl:col-span-4'>
          <img
            src={heroImage}
            alt='Técnico de Global Electric Services trabajando en lo alto de un poste de distribución eléctrica'
            className='absolute inset-0 h-full w-full object-cover object-[50%_40%]'
            width={1200}
            height={1600}
            fetchPriority='high'
            decoding='async'
          />
        </div>

        <div className='ges-hero-copy flex flex-col px-6 pb-12 pt-12 sm:px-10 lg:order-1 lg:col-span-7 lg:justify-center lg:py-16 lg:pr-14 xl:col-span-8'>
          <h1 className='text-base font-medium text-slate-300 sm:text-lg'>Global Electric Services</h1>
          <p className='ges-display mt-5 text-[clamp(2.3rem,3.9vw,4rem)] font-semibold leading-[1.05]'>
            <span className='block'>Energía que impulsa,</span>
            <span className='block'>ingeniería que respalda.</span>
          </p>
          <p className='mt-7 max-w-xl text-lg leading-relaxed text-slate-300'>
            Soluciones eléctricas integrales para industria, comercio, servicios públicos y gobierno en El
            Salvador y Centroamérica: ingeniería, media tensión y subestaciones, energía solar, generación de respaldo,
            automatización y mantenimiento especializado.
          </p>
          <div className='mt-9 flex flex-wrap gap-3'>
            <a
              href='https://wa.me/50376765329'
              target='_blank'
              rel='noreferrer'
              className='ges-btn ges-focus'
            >
              Cotizar por WhatsApp
            </a>
            <a
              href='tel:+50376765329'
              className='ges-focus rounded-sm border border-white/25 px-6 py-3 font-medium text-white transition-colors hover:border-global-main-color hover:text-global-main-color'
            >
              Emergencias 24/7: 7676-5329
            </a>
          </div>

          <div className='mt-14 xl:mt-20'>
            <nav aria-label='Nuestros servicios' className='ges-diagram'>
              <span aria-hidden='true' className='ges-source' />
              <span aria-hidden='true' className='ges-bus' />
              <ul className='ges-feeders'>
                {feeders.map((feeder) => (
                  <li key={feeder.to}>
                    <Link to={feeder.to} className='ges-feeder ges-focus'>
                      <span aria-hidden='true' className='ges-breaker' />
                      <span className='ges-feeder-label'>{feeder.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
