import { Sprout } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { WhatsAppButton } from './ui/WhatsAppButton'

const navLinks = [
  { href: '#calidad', label: 'Calidad' },
  { href: '#logistica', label: 'Retiro y Acceso' },
  { href: '#galeria', label: 'Galería' },
]

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-8 lg:px-12">
        <a href="#inicio" className="flex items-center gap-2 text-white">
          <Sprout className="h-7 w-7 text-neon-400" />
          <span className="text-lg font-bold tracking-tight">{siteConfig.companyName}</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/90 transition hover:text-neon-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <WhatsAppButton
          variant="outline"
          label="Contactar"
          className="!px-5 !py-2.5 text-sm"
        />
      </div>
    </header>
  )
}
