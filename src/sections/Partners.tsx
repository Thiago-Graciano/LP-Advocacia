import { partners } from '../content'
import s from './Partners.module.css'

export function Partners() {
  return (
    <section id="socios" className={`dark ${s.section}`} aria-labelledby="socios-title">
      <img className={s.photo} src={partners.image} alt={partners.imageAlt} loading="lazy" />
      <div className={s.content}>
        <h2 id="socios-title" className={`display ${s.title}`}>{partners.title}</h2>
        <p className={s.text}>{partners.text}</p>
        <ul className={s.people}>
          {partners.people.map((p) => (
            <li key={p.name}>
              <p className="display">{p.name}</p>
              <p className={s.role}>{p.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
