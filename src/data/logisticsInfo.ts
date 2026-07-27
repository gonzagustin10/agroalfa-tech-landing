import type { LogisticsFact } from '../types'

export const logisticsFacts: LogisticsFact[] = [
  {
    id: 'road',
    label: 'Tipo de camino',
    value: 'Tierra consolidada, transitable todo el año',
    icon: 'road',
  },
  {
    id: 'route',
    label: 'Distancia a ruta principal',
    value: '6 km hasta RP 70 / 12 km hasta RN 34',
    icon: 'route',
  },
  {
    id: 'truck',
    label: 'Capacidad de acceso',
    value: 'Camiones con acoplado y bitrenes',
    icon: 'truck',
  },
  {
    id: 'loader',
    label: 'Tipo de carga',
    value: 'Pala frontal o pinche, a coordinar',
    icon: 'loader',
  },
]
