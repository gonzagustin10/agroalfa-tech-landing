import { MessageCircle } from 'lucide-react'
import { useWhatsApp } from '../../hooks/useWhatsApp'

type Variant = 'primary' | 'outline' | 'floating'

interface WhatsAppButtonProps {
  message?: string
  variant?: Variant
  label?: string
  className?: string
}

const variantClasses: Record<Variant, string> = {
  primary:
    'inline-flex items-center justify-center gap-2 rounded-full bg-neon-500 px-6 py-3.5 text-base font-semibold text-alfalfa-950 shadow-lg shadow-neon-500/30 transition hover:bg-neon-400 hover:shadow-neon-400/40 active:scale-[0.98]',
  outline:
    'inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-6 py-3.5 text-base font-semibold text-white transition hover:bg-white hover:text-alfalfa-900',
  floating:
    'fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-4 text-white shadow-xl shadow-black/20 transition hover:scale-105 active:scale-95',
}

export function WhatsAppButton({
  message,
  variant = 'primary',
  label = 'Consultar Precio y Disponibilidad',
  className = '',
}: WhatsAppButtonProps) {
  const { getLink } = useWhatsApp()

  return (
    <a
      href={getLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variantClasses[variant]} ${className}`}
      aria-label={label}
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2.5} />
      {variant !== 'floating' && <span>{label}</span>}
    </a>
  )
}
