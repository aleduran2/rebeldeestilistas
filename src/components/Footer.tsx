import { SITE } from '@/lib/data'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoR}>R</span>
              <span className={styles.logoRest}>EBELDE</span>
            </div>
            <p className={styles.logoSub}>ESTILISTAS</p>
            <p className={styles.brandDesc}>
              Expertos en color, cortes y balayage.<br/>
              {SITE.experience} años creando looks únicos en La Plata.
            </p>
          </div>

          <nav aria-label="Navegación footer">
            <p className={styles.colTitle}>Servicios</p>
            <ul className={styles.links}>
              {['Cortes', 'Color', 'Balayage & Mechas', 'Tratamientos', 'Contorno'].map(s => (
                <li key={s}><a href="#servicios" className={styles.link}>{s}</a></li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={styles.colTitle}>Contacto</p>
            <ul className={styles.links}>
              <li><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.link}>WhatsApp</a></li>
              <li><a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={styles.link}>{SITE.instagramHandle}</a></li>
              <li><a href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>{SITE.address.street}</a></li>
              <li><a href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>La Plata, Buenos Aires</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© {new Date().getFullYear()} Rebelde Estilistas · La Plata, Buenos Aires</p>
          <div className={styles.social}>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram">Instagram</a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="WhatsApp">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
