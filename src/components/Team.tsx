import { TEAM, TESTIMONIALS } from '@/lib/data'
import styles from './Team.module.css'

export default function Team() {
  return (
    <>
      <section id="equipo" className={`section section--dark ${styles.team}`} aria-labelledby="team-heading">
        <div className="container">
          <div className={styles.hdr}>
            <p className={styles.eye}>Quiénes somos</p>
            <h2 id="team-heading" className={styles.title}>
              El equipo<br /><em>Rebelde</em>
            </h2>
            <p className={styles.desc}>
              Más de 23 años perfeccionando el arte del color y el corte en La Plata.
              Nos capacitamos continuamente con las marcas líderes del mercado.
            </p>
          </div>

          <div className={styles.grid}>
            {TEAM.map((m, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.avatar} aria-hidden="true">
                  <span className={styles.avatarInitials}>{m.initials}</span>
                </div>
                <h3 className={styles.name}>{m.name}</h3>
                <p className={styles.role}>{m.role}</p>
                <p className={styles.bio}>{m.bio}</p>
              </div>
            ))}
          </div>

          <div className={styles.brands}>
            <p className={styles.brandsLabel}>Trabajamos con</p>
            <div className={styles.brandsList}>
              {['Schwarzkopf Professional', "L'Oréal Professionnel", 'K18 Peptide Prep'].map(b => (
                <span key={b} className={styles.brandPill}>{b}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className={`section ${styles.testimonials}`} aria-labelledby="test-heading">
        <div className="container">
          <p className={styles.eye}>Lo que dicen nuestras clientas</p>
          <h2 id="test-heading" className={`${styles.title} ${styles.testTitle}`}>
            <em>Opiniones</em> reales
          </h2>
          <div className={styles.testGrid}>
            {TESTIMONIALS.map((t, i) => (
              <blockquote key={i} className={styles.testCard}>
                <div className={styles.stars} aria-label={`${t.stars} estrellas`}>
                  {'★'.repeat(t.stars)}
                </div>
                <p className={styles.testText}>{t.text}</p>
                <footer className={styles.testFooter}>
                  <strong className={styles.testName}>{t.name}</strong>
                  <span className={styles.testService}>{t.service}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
