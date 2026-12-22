import { Link } from 'react-router-dom'
import { HomeWelcome } from '../components/HomeWelcome'
import { SucessStories } from '../components/SucessStories'
import { WhyUs } from '../components/WhyUs'
import { LogoClouds } from '../components/LogoClouds'
import { Partners } from '../components/Partners'
import { EmergencyService } from '../components/EmergencyService'
import { ContactForm } from '../components/ContactForm'
import { Footer } from '../components/Footer'
import Map from '../components/GoogleMaps'
import { Seo } from '../components/Seo'
import { PAGE_META } from '@/lib/site'

export const Home = () => {
  return (
    <div className='flex flex-col'>
      <Seo {...PAGE_META.home} />
      <HomeWelcome />
      <SucessStories />
      <Partners />
      <section id='services' className='bg-global-main-color text-footer-bg-color'>
        <div className='mx-auto grid max-w-7xl items-center gap-x-16 gap-y-8 px-6 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:px-8'>
          <div className='max-w-3xl'>
            <h2 className='ges-h2'>Somos tus expertos eléctricos</h2>
            <p className='mt-4 text-lg leading-relaxed'>
              Servicios eléctricos profesionales, confiables y asequibles en todo El Salvador, que optimizan la energía
              y reducen los costos.
            </p>
          </div>
          <Link
            to='/services'
            className='ges-focus w-fit rounded-sm bg-footer-bg-color px-6 py-3 font-semibold text-white transition-colors hover:bg-black'
          >
            Ver los servicios
          </Link>
        </div>
      </section>
      <WhyUs/>
      <LogoClouds/>
      <EmergencyService/>
      <ContactForm/>
      <Map/>
      <Footer/>
    </div>
  )
}
