'use client'
import { useState, FormEvent } from 'react'
import { SITE } from '@/lib/data'
import styles from './Contact.module.css'

export default function Contact() {
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const data = new FormData(e.currentTarget)
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string,string>).toString(),
      })
      res.ok ? (setStatus('success'), (e.target as HTMLFormElement).reset()) : setStatus('error')
    } catch { setStatus('error') }
  }

  return (
    <section id="contacto" className={`section ${styles.contact}`} aria-labelledby="contact-heading">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.info}>
            <p className={styles.eye}>Contacto</p>
            <h2 id="contact-heading" className={styles.title}>
              Reservá tu<br /><em>turno</em>
            </h2>
            <p className={styles.desc}>
              La mejor forma de reservar es por WhatsApp. También podés escribirnos
              y te respondemos a la brevedad.
            </p>

            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.waBig} aria-label="Abrir WhatsApp de Rebelde Estilistas">
              <div className={styles.waIcon} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.47 14.38c-.3-.15-1.76-.87-2.04-.97s-.47-.15-.67.15-.77.97-.94 1.17-.35.22-.64.07a8.1 8.1 0 01-2.39-1.48 8.94 8.94 0 01-1.65-2.06c-.17-.3-.02-.46.13-.61s.3-.35.44-.52.2-.3.3-.5.05-.37-.02-.52-.67-1.61-.92-2.2c-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37s-1.04 1.02-1.04 2.48 1.07 2.88 1.22 3.08 2.1 3.2 5.08 4.49c.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42s.25-1.29.17-1.42-.27-.2-.57-.35zM12.05 21.8h-.02a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.73 1 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.46 4.44-9.9 9.91-9.9a9.84 9.84 0 016.99 2.9 9.9 9.9 0 012.9 7.01c0 5.46-4.45 9.86-9.91 9.86zm8.41-18.28A11.82 11.82 0 0012.04 0C5.38 0 0 5.39 0 12.05a12 12 0 001.6 6L0 24l6.14-1.61a11.97 11.97 0 005.9 1.5h.01C18.6 23.89 24 18.5 24 11.85a11.88 11.88 0 00-3.54-8.33z"/>
                </svg>
              </div>
              <div>
                <span className={styles.waLabel}>Reservar por WhatsApp</span>
                <span className={styles.waNum}>{SITE.whatsappNum}</span>
              </div>
              <span className={styles.waArr} aria-hidden="true">→</span>
            </a>

            <ul className={styles.infoList} aria-label="Información de contacto">
              <li className={styles.infoItem}>
                <span className={styles.infoIcon} aria-hidden="true">📍</span>
                <div>
                  <p className={styles.infoLabel}>Dirección</p>
                  <a href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.infoVal}>{SITE.address.full}</a>
                </div>
              </li>
              <li className={styles.infoItem}>
                <span className={styles.infoIcon} aria-hidden="true">📸</span>
                <div>
                  <p className={styles.infoLabel}>Instagram</p>
                  <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={styles.infoVal}>{SITE.instagramHandle}</a>
                </div>
              </li>
            </ul>

            <div className={styles.hours}>
              <p className={styles.hoursTitle}>Horarios</p>
              {SITE.hours.map((h, i) => (
                <div key={i} className={styles.hoursRow}>
                  <span className={styles.hoursDay}>{h.days}</span>
                  <span className={styles.hoursTime}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.formWrap}>
            {status === 'success' ? (
              <div className={styles.success} role="alert">
                <span className={styles.successMark} aria-hidden="true">✓</span>
                <h3 className={styles.successTitle}>¡Mensaje enviado!</h3>
                <p className={styles.successText}>Te respondemos a la brevedad. Para turnos urgentes, escribinos por WhatsApp.</p>
                <button onClick={() => setStatus('idle')} className={styles.resetBtn}>Enviar otro mensaje</button>
              </div>
            ) : (
              <form name="rebelde-contacto" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={handleSubmit} className={styles.form} noValidate>
                <input type="hidden" name="form-name" value="rebelde-contacto" />
                <p style={{ display: 'none' }}><label>No completar: <input name="bot-field" /></label></p>

                <h3 className={styles.formTitle}>Envianos un mensaje</h3>

                <div className={styles.frow}>
                  <div className={styles.fg}>
                    <label htmlFor="nombre" className={styles.flabel}>Nombre <span aria-hidden="true" className={styles.req}>*</span></label>
                    <input id="nombre" name="nombre" type="text" required autoComplete="name" className={styles.finput} placeholder="Tu nombre" />
                  </div>
                  <div className={styles.fg}>
                    <label htmlFor="tel" className={styles.flabel}>Teléfono</label>
                    <input id="tel" name="telefono" type="tel" autoComplete="tel" className={styles.finput} placeholder="221 xxx-xxxx" />
                  </div>
                </div>

                <div className={styles.fg}>
                  <label htmlFor="email" className={styles.flabel}>Email <span aria-hidden="true" className={styles.req}>*</span></label>
                  <input id="email" name="email" type="email" required autoComplete="email" className={styles.finput} placeholder="tu@email.com" />
                </div>

                <div className={styles.fg}>
                  <label htmlFor="servicio" className={styles.flabel}>Servicio de interés</label>
                  <select id="servicio" name="servicio" className={styles.fselect}>
                    <option value="">Seleccioná...</option>
                    <option>Corte Masculino</option>
                    <option>Corte Femenino</option>
                    <option>Color</option>
                    <option>Balayage / Mechas</option>
                    <option>Decoloración</option>
                    <option>Tratamiento K18</option>
                    <option>Contorno</option>
                    <option>Otro / Consultar</option>
                  </select>
                </div>

                <div className={styles.fg}>
                  <label htmlFor="msg" className={styles.flabel}>Mensaje <span aria-hidden="true" className={styles.req}>*</span></label>
                  <textarea id="msg" name="mensaje" required rows={4} className={styles.ftextarea} placeholder="Contanos qué estás buscando..." />
                </div>

                {status === 'error' && <p className={styles.err} role="alert">Hubo un error. Intentá por WhatsApp.</p>}

                <button type="submit" className={styles.submitBtn} disabled={status === 'sending'}>
                  {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
