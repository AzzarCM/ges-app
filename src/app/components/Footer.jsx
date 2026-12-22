import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp, faLinkedinIn, faInstagram, faFacebookF } from '@fortawesome/free-brands-svg-icons'
import logo from '../assets/svg/logo-horizontal-blanco.svg'

const items = [
  { value: 'Servicios', page: '/services' },
  { value: 'Proyectos', page: '/proyects' },
  { value: 'Nosotros', page: '/about' },
  { value: 'Contacto', page: '/contact' }
]

const social = [
  { name: 'WhatsApp', href: 'https://wa.me/50376765329', icon: faWhatsapp },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/global-electric-services-s-a-de-c-v/', icon: faLinkedinIn },
  { name: 'Instagram', href: 'https://www.instagram.com/globalelectricservices_sv/', icon: faInstagram },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61578807099934', icon: faFacebookF },
]

export const Footer = () => {
  return (
    <footer className='ges-on-dark border-t border-white/15 bg-footer-bg-color text-white'>
      <div className='mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-8'>
        <div className='grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.5fr]'>
          <div className='sm:col-span-2 lg:col-span-1'>
            <NavLink to='/home' className='ges-focus block w-fit max-w-full'>
              <img className='h-16 w-auto sm:h-20' src={logo} alt='Global Electric Services – Inicio' width={330} height={80} loading='lazy' decoding='async' />
            </NavLink>
            <ul className='mt-8 flex gap-3'>
              {social.map(({ name, href, icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target='_blank'
                    rel='noreferrer'
                    aria-label={name}
                    className='ges-focus flex h-11 w-11 items-center justify-center rounded-sm border border-white/25 transition-colors hover:border-global-main-color hover:text-global-main-color'
                  >
                    <FontAwesomeIcon size='lg' icon={icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label='Pie de página'>
            <ul className='space-y-3 text-lg'>
              {items.map((item) => (
                <li key={item.value}>
                  <NavLink to={item.page} className='ges-focus hover:text-global-main-color'>{item.value}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <address className='space-y-3 not-italic leading-relaxed text-slate-300'>
            <p>Final Calle San Salvador Poniente lote #3, Colonia Quezaltepec, Santa Tecla</p>
            <p>
              <a href='tel:+50376765329' className='ges-focus text-white hover:text-global-main-color'>+503 7676-5329</a>
              <br />
              Disponibles 24/7
            </p>
            <p>
              <a href='mailto:ventas@globalelectricsv.com' className='ges-focus text-white hover:text-global-main-color'>ventas@globalelectricsv.com</a>
            </p>
          </address>
        </div>
        <p className='mt-14 border-t border-white/15 pt-6 text-sm text-slate-400'>
          © {new Date().getFullYear()} Global Electric Services S.A. de C.V. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
