import { SITE } from '@/lib/data'
import styles from './Services.module.css'

const SERVICIOS = [
  { icon: '✂️', title: 'Cortes', desc: 'Masculino y femenino. Cada corte es un diseño pensado para tu forma de rostro y estilo de vida.' },
  { icon: '🎨', title: 'Color', desc: 'Coloración tono/tono, técnicas de fusión y cambios de look con asesoramiento previo incluido.' },
  { icon: '✨', title: 'Balayage & Mechas', desc: 'Especialistas en desgaste Schwarzkopf y L\'Oréal, reflejos y mechas para resultados naturales y luminosos.' },
  { icon: '💛', title: 'Tratamientos', desc: 'K18 y tratamientos reconstructores para devolver la salud y brillo al cabello procesado.' },
  { icon: '🔷', title: 'Contorno', desc: 'Técnica de contorno facial con color para realzar rasgos y aportar profundidad al look.' },
  { icon: '💬', title: 'Asesoramiento gratuito', desc: 'Antes de cualquier servicio te asesoramos sin cargo para encontrar el resultado ideal.' },
]

export default function Services() {
  return (
    <section id="servicios" className={`section section--dark ${styles.services}`} aria-labelledby="srv-heading">
      <div className="container">
        <div className={styles.hdr}>
          <p className={styles.eye}>¿Qué hacemos?</p>
          <h2 id="srv-heading" className={styles.title}>
            Arte que se<br /><em>lleva puesto</em>
          </h2>
          <p className={styles.desc}>
            Especializados en color, cortes y técnicas de decoloración.
            Usamos productos Schwarzkopf y L'Oréal Professionnel.
          </p>
        </div>

        <div className={styles.grid}>
          {SERVICIOS.map((s, i) => (
            <div key={i} className={styles.card}>
              <span className={styles.cardIcon} aria-hidden="true">{s.icon}</span>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardDesc}>{s.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.priceCta}>
          <div className={styles.priceCtaText}>
            <p className={styles.priceCtaTitle}>¿Querés saber los precios?</p>
            <p className={styles.priceCtaDesc}>
              Los precios varían según el largo del cabello y el servicio específico.
              Consultanos sin compromiso — el asesoramiento es siempre sin cargo.
            </p>
          </div>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.priceCtaBtn}
            aria-label="Consultar precios por WhatsApp"
          >
            Consultar precios →
          </a>
        </div>
      </div>
    </section>
  )
}
