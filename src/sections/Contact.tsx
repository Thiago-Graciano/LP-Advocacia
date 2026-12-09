import { useState, type FormEvent } from 'react'
import { brand, contact } from '../content'
import { whatsappLink } from '../lib/whatsapp'
import s from './Contact.module.css'

/**
 * Sem back-end: o formulário monta a mensagem e abre o WhatsApp do escritório.
 * A validação é a nativa do navegador (required, minLength, pattern).
 */
export function Contact() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const text = [
      `Olá! Meu nome é ${data.get('name')}.`,
      `Assunto: ${data.get('subject')}.`,
      String(data.get('message')),
      `Meu WhatsApp: ${data.get('phone')}`,
    ].join('\n')
    window.open(whatsappLink(brand.whatsapp, text), '_blank', 'noopener')
    setSent(true)
  }

  return (
    <section id="contato" className={`dark ${s.section}`} aria-labelledby="contato-title">
      <div className={s.intro}>
        <h2 id="contato-title" className={`display ${s.title}`}>{contact.title}</h2>
        <p className={s.text}>{contact.text}</p>
        <address className={s.info}>
          {contact.info.map((line) => <span key={line}>{line}</span>)}
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
        </address>
      </div>

      <form className={s.form} onSubmit={onSubmit}>
        <h3 className="display">Agende uma primeira conversa</h3>
        <label>
          Nome
          <input name="name" required minLength={2} autoComplete="name" placeholder="Como podemos te chamar" />
        </label>
        <label>
          WhatsApp
          <input name="phone" type="tel" required autoComplete="tel" placeholder="(00) 00000-0000" pattern="[\d\s()+-]{10,}" title="Informe o telefone com DDD" />
        </label>
        <label>
          Assunto
          <select name="subject" required defaultValue="">
            <option value="" disabled>Escolha uma área</option>
            {contact.subjects.map((sub) => <option key={sub}>{sub}</option>)}
          </select>
        </label>
        <label>
          Mensagem
          <textarea name="message" required minLength={10} rows={4} placeholder="Conte brevemente o seu caso" />
        </label>
        <button className="btn" data-variant="forest" type="submit">Enviar e agendar conversa</button>
        <p className={s.note} role="status">
          {sent ? 'Abrimos o WhatsApp com a sua mensagem. É só tocar em enviar.' : 'Respondemos em até 1 dia útil. Seus dados ficam só com o escritório.'}
        </p>
      </form>
    </section>
  )
}
