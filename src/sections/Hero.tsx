import { useRef } from 'react'
import { brand, hero } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import s from './Hero.module.css'

/** Hero fixado (pin): as portas do escritório deslizam para os lados e revelam a biblioteca. */
export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=200%', scrub: 1, pin: true },
      })
        .fromTo('[data-photo]', { scale: 1.18 }, { scale: 1, duration: 1 }, 0)
        .to('[data-center]', { autoAlpha: 0, scale: 0.92, ease: 'enter', duration: 0.25 }, 0.04)
        .to('[data-hint]', { autoAlpha: 0, duration: 0.1 }, 0)
        .to('[data-door="left"]', { xPercent: -100, ease: 'zoom', duration: 0.5 }, 0.1)
        .to('[data-door="right"]', { xPercent: 100, ease: 'zoom', duration: 0.5 }, 0.1)
        .from('[data-shade]', { autoAlpha: 0, duration: 0.2 }, 0.55)
        .from('[data-outro] > *', { autoAlpha: 0, y: 60, ease: 'enter', duration: 0.22, stagger: 0.08 }, 0.62)
    })
  }, { scope: root })

  return (
    <section ref={root} id="top" className={s.hero} aria-labelledby="hero-title">
      <img data-photo className={s.photo} src={hero.image} alt={hero.imageAlt} fetchPriority="high" />
      <div data-shade className={s.shade} />

      <div className={s.doors} aria-hidden="true">
        {(['left', 'right'] as const).map((side) => (
          <div key={side} data-door={side} className={s.door}>
            <span className={s.panel} />
            <span className={s.panelInner} />
            <span className={s.handle} />
          </div>
        ))}
      </div>

      <div data-center className={s.center}>
        <p className={s.eyebrow}>{hero.eyebrow}</p>
        <h1 id="hero-title" className={`display ${s.title}`}>{brand.name}</h1>
        <p className={s.lead}>{hero.lead}</p>
        <div className={s.ctas}>
          <a className="btn" data-variant="brass" href="#contato">Agendar uma conversa</a>
          <a className="btn" data-variant="ghost" href="#atuacao">Áreas de atuação</a>
        </div>
      </div>
      <p data-hint className={s.hint}>Role para abrir</p>

      <div data-outro className={s.outro}>
        <p className={`display ${s.outroTitle}`}>{hero.outroTitle}</p>
        <ul className={s.promises}>
          {hero.promises.map((p) => (
            <li key={p.title}>
              <strong>{p.title}</strong>
              <span>{p.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
