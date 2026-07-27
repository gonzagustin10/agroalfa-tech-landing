import { CheckCircle2, Loader2 } from 'lucide-react'
import { useStock } from '../../hooks/useStock'
import type { StockLevel } from '../../types'

const levelLabel: Record<StockLevel, string> = {
  alto: 'Stock Disponible',
  medio: 'Stock Limitado',
  bajo: 'Últimas Toneladas',
  agotado: 'Sin Stock',
}

const levelDot: Record<StockLevel, string> = {
  alto: 'bg-neon-500',
  medio: 'bg-amber-400',
  bajo: 'bg-orange-500',
  agotado: 'bg-red-500',
}

export function StockBadge({ className = '' }: { className?: string }) {
  const stock = useStock()

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-3 shadow-lg backdrop-blur-md ${className}`}
    >
      {stock.isLoading ? (
        <Loader2 className="h-5 w-5 animate-spin text-neon-400" />
      ) : (
        <span className={`relative flex h-3 w-3 ${levelDot[stock.level]} rounded-full`}>
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full ${levelDot[stock.level]} opacity-75`}
          />
        </span>
      )}
      <div className="text-left leading-tight">
        <p className="text-sm font-bold text-white">
          {stock.isLoading ? 'Consultando stock…' : levelLabel[stock.level]}
        </p>
        {!stock.isLoading && (
          <p className="flex items-center gap-1 text-xs text-white/70">
            <CheckCircle2 className="h-3.5 w-3.5 text-neon-400" />
            {stock.tonsAvailable} tn listas · {stock.nextHarvestLabel}
          </p>
        )}
      </div>
    </div>
  )
}
