import { MapPin, Milestone, Route, Truck } from 'lucide-react'
import type { ReactNode } from 'react'
import { Section } from './ui/Section'
import { siteConfig } from '../data/siteConfig'
import { logisticsFacts } from '../data/logisticsInfo'
import type { LogisticsFact } from '../types'

const iconMap: Record<LogisticsFact['icon'], ReactNode> = {
  road: <Route className="h-5 w-5" />,
  route: <Milestone className="h-5 w-5" />,
  truck: <Truck className="h-5 w-5" />,
  loader: <Truck className="h-5 w-5" />,
}

interface LocationMapProps {
  className?: string
}

function LocationMap({ className = '' }: LocationMapProps) {
  const { mapEmbedUrl, mapQuery } = siteConfig.location
  const src = mapEmbedUrl ?? `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-alfalfa-100 shadow-lg shadow-alfalfa-900/5 ${className}`}
    >
      <iframe
        title={`Ubicación de ${siteConfig.companyName} en ${mapQuery}`}
        src={src}
        className="h-[420px] w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}

function FactRow({ fact }: { fact: LogisticsFact }) {
  return (
    <div className="flex items-start gap-4 rounded-xl bg-white p-4 shadow-sm">
      <Section.IconBadge icon={iconMap[fact.icon]} className="shrink-0" />
      <div>
        <p className="text-sm font-semibold text-alfalfa-950/50">{fact.label}</p>
        <p className="font-semibold text-alfalfa-900">{fact.value}</p>
      </div>
    </div>
  )
}

export function LocationLogistics() {
  return (
    <Section id="logistica" tone="earth">
      <Section.Header>
        <Section.Eyebrow>Retiro en Tranquera</Section.Eyebrow>
        <Section.Title>Vení a buscarla, te esperamos</Section.Title>
        <Section.Subtitle>
          Trabajamos 100% bajo la modalidad FCA / Ex Works: coordinamos por
          WhatsApp el día y horario, y cargamos tu unidad directamente en el
          campo.
        </Section.Subtitle>
      </Section.Header>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <LocationMap />

        <div className="flex flex-col justify-center gap-4">
          <div className="flex items-center gap-2 text-alfalfa-700">
            <MapPin className="h-5 w-5" />
            <p className="font-semibold">
              {siteConfig.location.town}, {siteConfig.location.province}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {logisticsFacts.map((fact) => (
              <FactRow key={fact.id} fact={fact} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
