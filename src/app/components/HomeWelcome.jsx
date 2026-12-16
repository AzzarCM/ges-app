import '../pages/css/custom_home.css'
import heroImage from '../assets/img/global-banner-3.webp'

// The banner is a real <img> (not a CSS background) so the browser discovers it early
// and loads it with high priority: it is the Largest Contentful Paint element of the home page.
export const HomeWelcome = () => {
  return (
    <div className='relative w-full full-screen-banner-height flex items-center justify-center overflow-hidden'>
      <img
        src={heroImage}
        alt=''
        className='absolute inset-0 h-full w-full object-cover object-center'
        fetchPriority='high'
        decoding='async'
      />
      <div className='relative flex flex-col items-center rounded-md bg-gradient-to-r from-custom-black-gray from-25% xl:p-20'>
        <h1 className='text-white text-6xl xl:text-8xl font-bold text-center mb-10'>Global Electric Services</h1>
        <p className='text-white text-3xl max-w-2xl mb-10 font-thin text-center'>Servicios Eléctricos <span className='text-global-main-color font-bold'>Profesionales</span> en toda el área de El Salvador</p>
        <p className='text-white text-2xl max-w-3xl p-2 text-center'>Profesionales experimentados ofreciendo instalaciones eléctricas, reparaciones, y servicios de mantenimiento en propiedades comerciales y privadas.</p>
      </div>
    </div>
  )
}
