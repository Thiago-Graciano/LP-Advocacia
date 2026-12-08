import { faq } from '../content'
import s from './Faq.module.css'

/** <details> nativo: abre e fecha sem JavaScript e já é acessível. */
export function Faq() {
  return (
    <section className={s.section} aria-labelledby="faq-title">
      <h2 id="faq-title" className={`display ${s.title}`}>{faq.title}</h2>
      <div className={s.list}>
        {faq.items.map((item, i) => (
          <details key={item.q} className={s.item} name="faq" open={i === 0}>
            <summary className={s.q}>{item.q}</summary>
            <p className={s.a}>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
