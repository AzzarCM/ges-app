import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import { faInstagram } from '@fortawesome/free-brands-svg-icons'
import { faFacebookF } from '@fortawesome/free-brands-svg-icons'
import logo from '../assets/svg/logo-horizontal-blanco.svg'

const items = [
  { value: 'Servicios', page: '/services' },
  { value: 'Proyectos', page: '/proyects' },
  { value: 'Nosotros', page: '/about' },
  { value: 'Contacto', page: '/contact' }
]

export const Footer = () => {
  return (
    <div>
      <div className='pt-20 pb-20 bg-footer-bg-color'>
        <NavLink to='/home' className='mx-auto mb-10 block w-fit max-w-full px-6'>
          <img className='h-16 w-auto sm:h-20' src={logo} alt='Global Electric Services – Inicio' width={330} height={80} loading='lazy' decoding='async' />
        </NavLink>
        <div className='grid grid-cols-2 gap-2'>
          {items.map((item) => (
            <NavLink key={item.value} to={item.page} className="text-white text-center text-xl">{item.value}
            </NavLink>))}
        </div>
        <div className='flex justify-center mt-5'>
          <a href='https://wa.me/50376765329' target='_blank' rel='noreferrer' aria-label='WhatsApp'><FontAwesomeIcon size='2xl' color='white' icon={faWhatsapp} /></a>
          <a href='https://www.linkedin.com/company/global-electric-services-s-a-de-c-v/' target='_blank' rel='noreferrer' aria-label='LinkedIn'>
            <FontAwesomeIcon className='pl-5' size='2xl' color='white' icon={faLinkedinIn} />
          </a>
          <a href='https://www.instagram.com/globalelectricservices_sv/' target='_blank' rel='noreferrer' aria-label='Instagram'>
            <FontAwesomeIcon className='pl-5' size='2xl' color='white' icon={faInstagram} />
          </a>
          <a href='https://www.facebook.com/profile.php?id=61578807099934' target='_blank' rel='noreferrer' aria-label='Facebook'>
            <FontAwesomeIcon className='pl-5' size='2xl' color='white' icon={faFacebookF} />
          </a>
        </div>
      </div>
      <div className='bg-black'>
        <p className='text-white text-sm text-center font-thin'>© {new Date().getFullYear()} Global Electric Services S.A. de C.V. Todos los derechos reservados.</p>
      </div>
    </div>
  )
}
