import { useEffect, useState } from 'react'
import type { StockState } from '../types'

// Simula una consulta a un sistema de stock (ERP / planilla de campo).
// Reemplazar el cuerpo de fetchStock por un fetch real cuando exista un backend.
function fetchStock(): Promise<Omit<StockState, 'isLoading'>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        level: 'alto',
        tonsAvailable: 340,
        nextHarvestLabel: 'Próximo corte: Agosto 2026',
      })
    }, 600)
  })
}

export function useStock() {
  const [state, setState] = useState<StockState>({
    level: 'alto',
    tonsAvailable: 0,
    nextHarvestLabel: '',
    isLoading: true,
  })

  useEffect(() => {
    let isMounted = true

    fetchStock().then((data) => {
      if (isMounted) setState({ ...data, isLoading: false })
    })

    return () => {
      isMounted = false
    }
  }, [])

  return state
}
