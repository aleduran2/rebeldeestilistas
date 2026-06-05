'use client'
import { useState, useEffect } from 'react'
import { SITE } from '@/lib/data'
import styles from './Navbar.module.css'

const LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#antes-despues', label: 'Antes/Después' },
  { href: '#equipo', label: 'Equipo' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`} role="banner">
      <nav className={styles.nav} aria-label="Navegación principal">
        <div className="container">
          <div className={styles.inner}>
            <a href="#inicio" className={styles.logo} aria-label="Rebelde Estilistas — Inicio">
              <span className={styles.logoR}>R</span>
              <span className={styles.logoFull}>EBELDE</span>
              <span className={styles.logoDivider} aria-hidden="true" />
              <span className={styles.logoSub}>ESTILISTAS</span>
            </a>

            <ul className={styles.links} role="list">
              {LINKS.map(l => (
                <li key={l.href}>
                  <a href={l.href} className={styles.link}>{l.label}</a>
                </li>
              ))}
            </ul>

            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.cta} aria-label="Reservar turno por WhatsApp">
              Reservar turno
            </a>

            <button
              className={styles.burger}
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            >
              <span className={`${styles.bl} ${open ? styles.open : ''}`} />
              <span className={`${styles.bl} ${open ? styles.open : ''}`} />
              <span className={`${styles.bl} ${open ? styles.open : ''}`} />
            </button>
          </div>
        </div>

        <div id="mobile-menu" className={`${styles.mobile} ${open ? styles.mobileOpen : ''}`} aria-hidden={!open}>
          <ul role="list">
            {LINKS.map(l => (
              <li key={l.href}>
                <a href={l.href} className={styles.mobileLink} onClick={() => setOpen(false)}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href={SITE.whatsapp} className={styles.mobileCta} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                Reservar turno →
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
