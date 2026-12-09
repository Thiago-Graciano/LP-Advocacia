import { useState } from 'react'
import { faq } from '../content'
import s from './Faq.module.css'

/**
 * Acordeão de uma pergunta aberta por vez.
 * A altura anima via CSS (grid-template-rows 0fr → 1fr), então a pergunta que fecha
 * e a que abre deslizam juntas. `inert` tira do teclado e do leitor de tela o que está fechado.
 */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className={s.section} aria-labelledby="faq-title">
      <h2 id="faq-title" className={`display ${s.title}`}>{faq.title}</h2>
      <div className={s.list}>
        {faq.items.map((item, i) => {
          const isOpen = i === open
          return (
            <div key={item.q} className={s.item} data-open={isOpen}>
              <h3>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  className={s.q}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  {item.q}
                  <span className={s.icon} aria-hidden="true" />
                </button>
              </h3>
              <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={s.panel} inert={!isOpen}>
                <p className={s.a}>{item.a}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
