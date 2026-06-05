// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import { SITE } from '@/lib/data'

export const metadata: Metadata = {
  metadataBase: new URL('https://rebeldeestilistas.com.ar'),
  title: {
    default: 'Rebelde Estilistas — Peluquería La Plata | Balayage & Color',
    template: '%s | Rebelde Estilistas La Plata',
  },
  description: 'Más de 23 años de experiencia en cortes y color en La Plata. Especialistas en balayage, decoloración y cambios de look. Asesoramiento sin cargo. Av. 25 N° 1397.',
  keywords: [
    'peluquería la plata',
    'balayage la plata',
    'colorista la plata',
    'corte de pelo la plata',
    'decoloración la plata',
    'mechas la plata',
    'rebelde estilistas',
    'peluquería av 25 la plata',
  ],
  openGraph: {
    title: 'Rebelde Estilistas — Peluquería La Plata',
    description: '23 años creando looks únicos. Especialistas en balayage, color y cortes. Av. 25 N° 1397, La Plata.',
    url: 'https://rebeldeestilistas.com.ar',
    siteName: 'Rebelde Estilistas',
    locale: 'es_AR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rebelde Estilistas — Peluquería La Plata',
    description: '23 años creando looks únicos. Especialistas en balayage y color.',
  },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  name: SITE.name,
  description: SITE.description,
  url: 'https://rebeldeestilistas.com.ar',
  telephone: SITE.whatsappNum,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.province,
    postalCode: SITE.address.cp,
    addressCountry: 'AR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: -34.9203, longitude: -57.9541 },
  openingHours: ['Mo-Fr 09:00-20:00', 'Sa 09:00-18:00'],
  priceRange: '$$',
  sameAs: [SITE.instagram],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios de Peluquería',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
