import { Droplets, FileCheck2, Leaf, Percent, Weight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Section } from './ui/Section'
import { qualityMetrics, labCertificate } from '../data/qualityMetrics'
import type { QualityMetric } from '../types'

const iconMap: Record<QualityMetric['icon'], ReactNode> = {
  protein: <Percent className="h-6 w-6" />,
  humidity: <Droplets className="h-6 w-6" />,
  fiber: <Leaf className="h-6 w-6" />,
  weight: <Weight className="h-6 w-6" />,
}

function MetricCard({ metric }: { metric: QualityMetric }) {
  return (
    <div className="group rounded-2xl border border-alfalfa-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-alfalfa-900/5">
      <Section.IconBadge icon={iconMap[metric.icon]} />
      <p className="mt-5 text-3xl font-extrabold text-alfalfa-900">{metric.value}</p>
      <p className="mt-1 text-sm font-semibold text-alfalfa-700">{metric.label}</p>
      <p className="mt-2 text-sm text-alfalfa-950/60">{metric.helper}</p>
    </div>
  )
}

function LabCertificateCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-alfalfa-200 bg-gradient-to-br from-alfalfa-50 to-white p-8 shadow-sm">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-neon-500/10" />

      <div className="relative flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-alfalfa-600 text-white">
            <FileCheck2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-alfalfa-600">
              Certificado de Análisis
            </p>
            <p className="text-xs text-alfalfa-950/50">{labCertificate.labName}</p>
          </div>
        </div>
        <span className="rounded-full bg-neon-500/15 px-3 py-1 text-xs font-bold text-alfalfa-700">
          Verificado
        </span>
      </div>

      <dl className="relative mt-6 grid grid-cols-2 gap-4 border-t border-dashed border-alfalfa-200 pt-6 text-sm">
        <div>
          <dt className="text-alfalfa-950/50">N° de muestra</dt>
          <dd className="font-semibold text-alfalfa-900">{labCertificate.sampleCode}</dd>
        </div>
        <div>
          <dt className="text-alfalfa-950/50">Emisión</dt>
          <dd className="font-semibold text-alfalfa-900">{labCertificate.issueDate}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-alfalfa-950/50">Método</dt>
          <dd className="font-semibold text-alfalfa-900">{labCertificate.method}</dd>
        </div>
      </dl>

      <p className="relative mt-6 text-xs text-alfalfa-950/40">
        * Documento ilustrativo. El certificado completo se comparte por
        WhatsApp junto con el análisis de cada lote.
      </p>
    </div>
  )
}

export function ProductSpecs() {
  return (
    <Section id="calidad" tone="light">
      <Section.Header align="center">
        <Section.Eyebrow>Ficha de Calidad</Section.Eyebrow>
        <Section.Title>Alfalfa analizada, lote por lote</Section.Title>
        <Section.Subtitle>
          Cada rollo sale del campo con parámetros controlados para que sepas
          exactamente qué le estás dando a tu hacienda.
        </Section.Subtitle>
      </Section.Header>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {qualityMetrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
        <div className="sm:col-span-2 lg:col-span-1">
          <LabCertificateCard />
        </div>
      </div>
    </Section>
  )
}
