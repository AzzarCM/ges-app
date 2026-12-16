// Central SEO / business data. Keep in sync with index.html (static fallback tags + JSON-LD)
// and public/sitemap.xml when changing the domain or a route.
export const SITE_URL = 'https://globalelectricsv.com'
export const SITE_NAME = 'Global Electric Services'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`

export const PAGE_META = {
  home: {
    path: '/home',
    title: 'Global Electric Services | Servicios eléctricos en El Salvador',
    description:
      'Ingeniería, suministro, construcción y mantenimiento eléctrico en media y baja tensión en El Salvador. Plantas de emergencia, subestaciones y servicio 24/7.',
  },
  services: {
    path: '/services',
    title: 'Servicios eléctricos: ingeniería, mantenimiento y mediciones | GES',
    description:
      'Ingeniería y diseño eléctrico, suministro de equipos, operación y mantenimiento 24/7, mediciones certificadas, construcción y energías renovables en El Salvador.',
  },
  projects: {
    path: '/proyects',
    title: 'Proyectos eléctricos y casos de éxito | Global Electric Services',
    description:
      'Subestaciones, plantas de emergencia, transferencias automáticas, acometidas de media tensión y monitoreo eléctrico para hospitales, industria e instituciones en El Salvador.',
  },
  about: {
    path: '/about',
    title: 'Nosotros: más de 30 años en soluciones eléctricas | GES',
    description:
      'Conoce a Global Electric Services: equipo con más de 30 años de experiencia en respaldo de energía, ingeniería y mantenimiento eléctrico en El Salvador.',
  },
  contact: {
    path: '/contact',
    title: 'Contacto y cotizaciones | Global Electric Services',
    description:
      'Solicita una cotización gratuita o servicio de emergencia eléctrica 24/7. Santa Tecla, La Libertad, El Salvador. WhatsApp +503 7676-5329.',
  },
  notFound: {
    title: 'Página no encontrada | Global Electric Services',
    description: 'La página que buscas no existe.',
    noindex: true,
  },
}
