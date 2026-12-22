const MISSION =
  'Brindar soluciones integrales de energía eléctrica que garanticen la continuidad operativa de la industria, la eficiencia del comercio y el bienestar de los hogares.'

const VISION =
  'Ser el referente líder en soluciones de disponibilidad eléctrica a nivel nacional, distinguiéndonos por nuestra capacidad de respuesta inmediata y la implementación de sistemas energéticos sostenibles.'

export const MissionVision = () => {
  return (
    <section className="bg-footer-bg-color py-20 text-white sm:py-28" aria-label="Misión y visión">
      <div className="mx-auto grid max-w-7xl px-6 lg:px-8 gap-x-16 gap-y-14 lg:grid-cols-2">
        {[
          { title: 'Misión', text: MISSION },
          { title: 'Visión', text: VISION },
        ].map(({ title, text }) => (
          <div key={title} className="border-t-2 border-global-main-color pt-6">
            <h2 className="ges-h2">{title}</h2>
            <p className="mt-5 max-w-xl text-xl leading-relaxed text-slate-300">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
