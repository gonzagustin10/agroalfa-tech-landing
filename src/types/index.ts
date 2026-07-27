export type StockLevel = 'alto' | 'medio' | 'bajo' | 'agotado'

export interface StockState {
  level: StockLevel
  tonsAvailable: number
  nextHarvestLabel: string
  isLoading: boolean
}

export interface QualityMetric {
  id: string
  label: string
  value: string
  helper: string
  icon: 'protein' | 'humidity' | 'weight' | 'fiber'
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  caption: string
  span?: 'col-span-2' | 'row-span-2'
}

export interface LogisticsFact {
  id: string
  label: string
  value: string
  icon: 'road' | 'route' | 'truck' | 'loader'
}

export interface WhatsAppConfig {
  phoneNumber: string
  defaultMessage: string
}
