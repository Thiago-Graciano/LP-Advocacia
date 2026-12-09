import { useState } from 'react'
import { SectionHead } from '../components/SectionHead'
import { areas } from '../content'
import s from './Areas.module.css'

/** Lista de áreas em acordeão: uma aberta por vez, acessível por teclado. */
export function Areas() {
  const [open, setOpen] = useState(0)

  return (
    <section id="atuacao" className={s.section} aria-labelledby="atuacao-title">
      <SectionHead id="atuacao-title" title={areas.title} lead={areas.lead} />
      <ul className={s.list}>
        {areas.items.map((a, i) => {
          const isOpen = i === open
          return (
            <li key={a.name} className={s.item} data-open={isOpen}>
              <button type="button" className={s.row} aria-expanded={isOpen} aria-controls={`area-${i}`} onClick={() => setOpen(i)}>
                <span className={`display ${s.name}`}>{a.name}</span>
                <span className={s.text}>{a.text}</span>
                <span className={s.arrow} aria-hidden="true">↗</span>
              </button>
              {/* Mesma técnica do FAQ: a altura anima de 0fr a 1fr. */}
              <div id={`area-${i}`} className={s.panel} inert={!isOpen}>
                <div className={s.topics}>
                  {a.topics.map((t) => <span key={t}>{t}</span>)}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
