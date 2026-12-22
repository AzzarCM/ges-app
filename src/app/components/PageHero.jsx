/* eslint-disable react/prop-types -- project does not use the prop-types package */

// Top banner of the inner pages. `imageRef` comes from useParallax().
export const PageHero = ({ title, text, image, imageRef }) => (
  <header className='relative isolate flex min-h-[22rem] items-end overflow-hidden border-b-2 border-global-main-color bg-footer-bg-color text-white sm:min-h-[28rem]'>
    <div className='absolute inset-0 -z-20 overflow-hidden'>
      <img ref={imageRef} src={image} alt='' fetchPriority='high' className='h-full w-full object-cover will-change-transform' />
    </div>
    {/* keeps the white text readable over any photo */}
    <div
      aria-hidden='true'
      className='absolute inset-0 -z-10 bg-gradient-to-t from-footer-bg-color via-footer-bg-color/70 to-footer-bg-color/20'
    />
    <div className='mx-auto w-full max-w-7xl px-6 pb-12 pt-24 sm:pb-16 lg:px-8'>
      <h1 className='ges-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl'>{title}</h1>
      <p className='mt-4 max-w-2xl text-lg leading-relaxed text-gray-100'>{text}</p>
    </div>
  </header>
)
