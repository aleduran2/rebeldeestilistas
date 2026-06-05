import { SITE } from '@/lib/data'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-label="Inicio">
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.line1} />
        <div className={styles.line2} />
        <div className={styles.line3} />
        <div className={styles.glow} />
      </div>

      <div className="container">
        <div className={styles.inner}>
          <div className={styles.content}>
            <p className={styles.eyebrow} aria-label="23 años de experiencia">
              <span className={styles.eyebrowLine} aria-hidden="true" />
              Est. 2001 — La Plata, Buenos Aires
            </p>

            <h1 className={styles.title}>
              <span className={styles.titleLine1}>Tu mejor</span>
              <span className={styles.titleLine2}>
                <em>versión</em>
              </span>
              <span className={styles.titleLine3}>empieza aquí.</span>
            </h1>

            <p className={styles.sub}>
              Expertos en color, cortes y balayage.{' '}
              <strong>{SITE.experience} años</strong> creando looks únicos en La Plata.
              Asesoramiento sin cargo antes de cualquier cambio.
            </p>

            <div className={styles.actions}>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.btnGold} aria-label="Reservar turno por WhatsApp">
                Reservar turno
                <span className={styles.arrow} aria-hidden="true">→</span>
              </a>
              <a href="#servicios" className={styles.btnGhost}>
                Ver servicios
              </a>
            </div>

            <div className={styles.stats} role="list" aria-label="Datos de Rebelde Estilistas">
              <div className={styles.stat} role="listitem">
                <span className={styles.statNum}>23</span>
                <span className={styles.statLabel}>Años de<br/>experiencia</span>
              </div>
              <div className={styles.statBar} aria-hidden="true" />
              <div className={styles.stat} role="listitem">
                <span className={styles.statNum}>3K+</span>
                <span className={styles.statLabel}>Seguidores<br/>Instagram</span>
              </div>
              <div className={styles.statBar} aria-hidden="true" />
              <div className={styles.stat} role="listitem">
                <span className={styles.statNum}>100%</span>
                <span className={styles.statLabel}>Asesoramiento<br/>sin cargo</span>
              </div>
            </div>
          </div>

          <div className={styles.visual} aria-hidden="true">
            <div className={styles.logoBlock}>
              <div className={styles.logoBig}>
                <span className={styles.logoBigR}>R</span>
                <span className={styles.logoBigRest}>BD</span>
              </div>
              <div className={styles.logoBrand}>REBELDE</div>
              <div className={styles.logoEst}>ESTILISTAS</div>
              <div className={styles.logoSep} />
              <div className={styles.logoAddr}>Av. 25 N° 1397 · La Plata</div>
            </div>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.igBadge}
              aria-label="Ver Instagram de Rebelde Estilistas"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
              {SITE.instagramHandle}
            </a>
          </div>
        </div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>scroll</span>
      </div>
    </section>
  )
}
