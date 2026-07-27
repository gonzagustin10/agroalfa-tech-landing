import { useCallback } from 'react'
import { whatsAppConfig } from '../data/siteConfig'

export function useWhatsApp() {
  const getLink = useCallback((customMessage?: string) => {
    const message = encodeURIComponent(customMessage ?? whatsAppConfig.defaultMessage)
    return `https://wa.me/${whatsAppConfig.phoneNumber}?text=${message}`
  }, [])

  const openWhatsApp = useCallback(
    (customMessage?: string) => {
      window.open(getLink(customMessage), '_blank', 'noopener,noreferrer')
    },
    [getLink],
  )

  return { getLink, openWhatsApp }
}
