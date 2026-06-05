// src/lib/data.ts

export const SITE = {
  name: 'Rebelde Estilistas',
  shortName: 'Rebelde',
  tagline: 'Expertos en color, cortes y balayage.',
  tagline2: '23 años creando looks únicos.',
  description: 'Más de 23 años de experiencia en cortes y color. Especialistas en balayage, coloración y cambios de look únicos. Tu pelo refleja tu personalidad y tu mejor versión.',
  address: {
    street: 'Av. 25 N° 1397',
    city: 'La Plata',
    province: 'Buenos Aires',
    cp: 'B1904',
    full: 'Av. 25 N° 1397, La Plata, Buenos Aires',
    mapsUrl: 'https://maps.google.com/?q=Av+25+1397+La+Plata+Buenos+Aires',
  },
  whatsapp: 'https://wa.me/5492214000000',
  whatsappNum: '+54 9 221 400-0000',
  instagram: 'https://www.instagram.com/rebelde.estilistas/',
  instagramHandle: '@rebelde.estilistas',
  hours: [
    { days: 'Lunes a Viernes', time: '09:00 – 20:00' },
    { days: 'Sábados', time: '09:00 – 18:00' },
    { days: 'Domingos', time: 'Cerrado' },
  ],
  experience: '23',
  followers: '3.138',
}

export const TEAM = [
  {
    name: 'Rebelde Team',
    role: 'Estilistas & Coloristas',
    bio: 'Más de 23 años transformando looks en La Plata. Especialistas certificados en técnicas Schwarzkopf y L\'Oréal Professionnel.',
    initials: 'RT',
  },
  {
    name: 'Especialistas en Color',
    role: 'Balayage & Decoloración',
    bio: 'Dominio total de técnicas de balayage, mechas y coloración. Usamos productos de las mejores marcas del mercado.',
    initials: 'EC',
  },
  {
    name: 'Asesoramiento Sin Cargo',
    role: 'Consultoría de Imagen',
    bio: 'Antes de cualquier cambio, te asesoramos sin cargo para encontrar el look que mejor se adapte a tu personalidad.',
    initials: 'AC',
  },
]

export const BEFORE_AFTER = [
  { label: 'Balayage natural', service: 'Desgaste + Mechas' },
  { label: 'Cambio de look total', service: 'Color + Corte' },
  { label: 'Color tono/tono', service: 'Coloración Loreal' },
  { label: 'Reflejos en morena', service: 'Reflejos + Tratamiento' },
  { label: 'Rubio platinado', service: 'Desgaste Schwarzkopf' },
  { label: 'Corte + color otoño', service: 'Corte Femenino + Color' },
]

export const TESTIMONIALS = [
  {
    name: 'Valentina M.',
    text: 'Me hice el balayage y quedé enamorada del resultado. El equipo te asesora antes de hacer cualquier cosa, eso me dio mucha confianza.',
    service: 'Desgaste + Mechas',
    stars: 5,
  },
  {
    name: 'Lucía P.',
    text: '23 años no son casualidad. El nivel técnico es increíble y el trato muy amable. Ya llevo años yendo y nunca me decepcionaron.',
    service: 'Color Tono/Tono',
    stars: 5,
  },
  {
    name: 'Martina R.',
    text: 'Vine con una foto de referencia y lo lograron exactamente. Productos de primera marca y resultado profesional.',
    service: 'Corte Femenino + Color',
    stars: 5,
  },
]
