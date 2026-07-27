import type { QualityMetric } from '../types'

// Valores de referencia ilustrativos. Reemplazar por los resultados reales
// del último análisis de laboratorio antes de publicar.
export const qualityMetrics: QualityMetric[] = [
  {
    id: 'protein',
    label: 'Proteína Bruta',
    value: '22.4%',
    helper: 'Corte en botón floral, ideal para tambo y recría',
    icon: 'protein',
  },
  {
    id: 'humidity',
    label: 'Humedad de Enfardado',
    value: '11.8%',
    helper: 'Conservación segura, sin riesgo de combustión',
    icon: 'humidity',
  },
  {
    id: 'fiber',
    label: 'Fibra FDA',
    value: '28.6%',
    helper: 'Buena digestibilidad y estructura fibrosa',
    icon: 'fiber',
  },
  {
    id: 'weight',
    label: 'Peso Promedio Rollo',
    value: '380 kg',
    helper: 'Rollos silobolseros de 1.20m, atado en malla',
    icon: 'weight',
  },
]

export const labCertificate = {
  labName: 'Laboratorio de Nutrición Animal — Rafaela, Santa Fe',
  sampleCode: 'AAT-2026-0143',
  issueDate: '15/06/2026',
  method: 'NIRS (Espectroscopía de Infrarrojo Cercano)',
}
