import { proof } from '../content'
import s from './Proof.module.css'

export function Proof() {
  return (
    <section className={s.section} aria-label="Depoimento e casos">
      <figure>
        <blockquote className={`display ${s.quote}`}>“{proof.quote}”</blockquote>
        <figcaption className={s.author}>
          <strong>{proof.author}</strong>
          <span>{proof.detail}</span>
        </figcaption>
      </figure>
      <ul className={s.cases}>
        {proof.cases.map((c) => (
          <li key={c.title}>
            <p className={s.area}>{c.area}</p>
            <h3 className="display">{c.title}</h3>
            <p className={s.text}>{c.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
