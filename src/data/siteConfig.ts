import type { WhatsAppConfig } from '../types'

export const siteConfig = {
  companyName: 'AgroAlfa Tech',
  tagline: 'Alfalfa premium, directo del campo a tu tranquera',
  location: {
    town: 'Gregoria Pérez de Denis',
    province: 'Santa Fe',
    country: 'Argentina',
    mapQuery: 'Gregoria Pérez de Denis, Santa Fe, Argentina',
    lat: -28.229338456755983,
    lng: -61.54648871238081,
    // Embed verificado (Google Maps) con el pin exacto de la localidad.
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28122.198224382842!2d-61.54648871238081!3d-28.229338456755983!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94381039254de7a1%3A0x45c93b4e3925124a!2sGregoria%20P%C3%A9rez%20de%20Denis%2C%20Santa%20Fe!5e0!3m2!1ses-419!2sar!4v1785188490562!5m2!1ses-419!2sar',
  },
  contact: {
    phoneDisplay: '+54 9 3492 40-0000',
    email: 'ventas@agroalfatech.com.ar',
  },
} as const

export const whatsAppConfig: WhatsAppConfig = {
  // Formato internacional sin "+" ni espacios, ej: 549 + código de área sin 0 + número sin 15.
  phoneNumber: '5493492400000',
  defaultMessage:
    'Hola AgroAlfa Tech, quiero consultar precio y disponibilidad de alfalfa para retiro en tranquera.',
}
