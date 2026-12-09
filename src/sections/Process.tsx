import { SectionHead } from '../components/SectionHead'
import { process } from '../content'
import s from './Process.module.css'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI']

export function Process() {
  return (
    <section id="processo" className={s.section} aria-labelledby="processo-title">
      <SectionHead id="processo-title" title={process.title} lead={process.lead} />
      <ol className={s.steps}>
        {process.steps.map((step, i) => (
          <li key={step.title}>
            <span className={`display ${s.num}`} aria-hidden="true">{ROMAN[i]}</span>
            <h3 className={s.title}>{step.title}</h3>
            <p className={s.text}>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
