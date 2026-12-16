// The eight service lines of the "Catálogo GES 2026", in catalog order.
// Used by the services page (one section per entry, `id` is its anchor), the navbar menu
// and the single-line diagram in the home hero. Keep the three in step by editing only this list.
export const SERVICES = [
  {
    id: 'ingenieria',
    title: 'Ingeniería y estudios especializados',
    short: 'Ingeniería y estudios',
    summary: 'Diseño eléctrico, memorias de cálculo, calidad de energía y trámites OIA',
  },
  {
    id: 'media-tension',
    title: 'Media tensión y subestaciones',
    short: 'Media tensión y subestaciones',
    summary: 'Líneas, celdas, transformadores y subestaciones nuevas o ampliadas',
  },
  {
    id: 'pruebas',
    title: 'Pruebas y puesta en servicio',
    short: 'Pruebas y puesta en servicio',
    summary: 'Aislamiento, TTR, protecciones, commissioning e informes técnicos',
    legacyIds: ['mediciones'],
  },
  {
    id: 'energias-renovables',
    title: 'Energía solar y sistemas híbridos',
    short: 'Energía solar',
    summary: 'Sistemas fotovoltaicos a medida, con baterías o generación convencional',
  },
  {
    id: 'generacion-respaldo',
    title: 'Generación de respaldo y microredes',
    short: 'Generación de respaldo',
    summary: 'Plantas de emergencia, transferencias automáticas y sincronización',
  },
  {
    id: 'automatizacion',
    title: 'Automatización, control y monitoreo',
    short: 'Automatización y control',
    summary: 'SCADA, control de procesos, factor de potencia y tecnología ComAp',
  },
  {
    id: 'mantenimiento',
    title: 'Mantenimiento y diagnóstico',
    short: 'Mantenimiento',
    summary: 'Preventivo, correctivo, termografía y diagnóstico de fallas 24/7',
  },
  {
    id: 'proyectos-llave-en-mano',
    title: 'Proyectos llave en mano y suministro',
    short: 'Proyectos llave en mano',
    summary: 'Ingeniería, suministro, instalación y puesta en marcha a cargo de GES',
    legacyIds: ['suministros', 'construccion'],
  },
]
