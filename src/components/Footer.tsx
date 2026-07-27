import { Mail, MapPin, Phone, Sprout } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-alfalfa-950 text-white/70">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-white">
              <Sprout className="h-6 w-6 text-neon-400" />
              <span className="text-lg font-bold">{siteConfig.companyName}</span>
            </div>
            <p className="mt-3 max-w-xs text-sm">
              Producción y venta de alfalfa con retiro en tranquera. Calidad
              de campo, trato directo.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/50">
              Contacto
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-neon-400" />
                {siteConfig.contact.phoneDisplay}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-neon-400" />
                {siteConfig.contact.email}
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/50">
              Ubicación
            </p>
            <p className="mt-3 flex items-start gap-2 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neon-400" />
              {siteConfig.location.town}, {siteConfig.location.province},{' '}
              {siteConfig.location.country}. Retiro en tranquera, con turno
              coordinado por WhatsApp.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/40">
          © {year} {siteConfig.companyName}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
