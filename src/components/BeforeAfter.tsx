import { BEFORE_AFTER, SITE } from '@/lib/data'
import styles from './BeforeAfter.module.css'

export default function BeforeAfter() {
  return (
    <section id="antes-despues" className={`section section--darker ${styles.ba}`} aria-labelledby="ba-heading">
      <div className="container">
        <div className={styles.hdr}>
          <p className={styles.eye}>Transformaciones reales</p>
          <h2 id="ba-heading" className={styles.title}>
            Antes &<br /><em>Después</em>
          </h2>
          <p className={styles.desc}>
            Cada trabajo es único. Seguinos en Instagram para ver más transformaciones
            y los resultados de nuestro equipo.
          </p>
        </div>

        <div className={styles.grid}>
          {BEFORE_AFTER.map((item, i) => (
            <div key={i} className={styles.card} aria-label={`Transformación: ${item.label}`}>
              <div className={styles.cardVisual} aria-hidden="true">
                <div className={styles.before}>
                  <span className={styles.photoPlaceholder}>ANTES</span>
                </div>
                <div className={styles.divider} aria-hidden="true">
                  <span className={styles.dividerIcon}>↔</span>
                </div>
                <div className={styles.after}>
                  <span className={styles.photoPlaceholder}>DESPUÉS</span>
                </div>
              </div>
              <div className={styles.cardInfo}>
                <p className={styles.cardLabel}>{item.label}</p>
                <p className={styles.cardService}>{item.service}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.igCta}>
          <p className={styles.igText}>
            ¿Querés ver más resultados? Seguinos en Instagram
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.igBtn}
            aria-label="Ver Instagram de Rebelde Estilistas"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>
            {SITE.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  )
}
