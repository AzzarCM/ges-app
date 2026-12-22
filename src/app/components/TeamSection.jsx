import cristian from '../assets/img/cristian.png'
import julian from '../assets/img/julian.png'
import henry from '../assets/img/henry.png'
import elisa from '../assets/img/elisa.png'

const people = [
  {
    name: 'Cristian Mundo',
    role: 'Gerencia General',
    imageUrl:
      cristian,
  },
  {
    name: 'Julián Montoya',
    role: 'Proyectos',
    imageUrl:
      julian,
  },
  {
    name: 'Henry Aguilar',
    role: 'Soluciones O&M',
    imageUrl:
      henry,
  },
  {
    name: 'Elizabeth de Lemus',
    role: 'Contabilidad y Administración',
    imageUrl:
      elisa,
  },
  // More people...
]

export const TeamSection = () => {
  return (
    <section id='team' className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="ges-h2 text-footer-bg-color">Nuestro equipo</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">
          Somos un grupo dinámico de personas apasionadas por lo que hacemos y dedicadas a brindar
          los mejores resultados para nuestros clientes.
        </p>
        <ul role="list" className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {people.map((person) => (
            <li key={person.name}>
              <img
                className="h-32 w-32 rounded-full object-cover sm:h-40 sm:w-40"
                src={person.imageUrl}
                alt={`${person.name}, ${person.role} en Global Electric Services`}
                loading="lazy"
                decoding="async"
              />
              <h3 className="mt-5 text-lg font-semibold text-footer-bg-color">{person.name}</h3>
              <p className="text-gray-600">{person.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
