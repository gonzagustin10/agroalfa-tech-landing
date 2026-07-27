import { useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { StockBadge } from './ui/StockBadge'
import { WhatsAppButton } from './ui/WhatsAppButton'

const POSTER_IMAGE =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Bourdeilles_pastures_sunset_%28Unsplash%29.jpg/1920px-Bourdeilles_pastures_sunset_%28Unsplash%29.jpg'

// Video de fondo ficticio/placeholder: reemplazar VIDEO_SRC por un clip propio
// (o uno licenciado de Pexels) antes de producción. Si falla la carga o se deja
// vacío, el Hero degrada de forma automática a la imagen de fondo.
const VIDEO_SRC = ''

export function Hero() {
  const [videoFailed, setVideoFailed] = useState(!VIDEO_SRC)

  return (
    <section id="inicio" className="relative flex min-h-[92svh] items-center overflow-hidden bg-alfalfa-950">
      <div className="absolute inset-0">
        <img
          src={POSTER_IMAGE}
          alt="Campo de alfalfa al amanecer"
          className="h-full w-full object-cover"
        />
        {!videoFailed && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoFailed(true)}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-alfalfa-950 via-alfalfa-950/60 to-alfalfa-950/30" />
        <div className="absolute inset-0 bg-alfalfa-950/20" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 pt-24 sm:px-8 lg:px-12">
        <div className="mb-8 flex max-w-xs animate-fade-up">
          <StockBadge />
        </div>

        <h1
          className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white animate-fade-up sm:text-5xl lg:text-6xl"
          style={{ animationDelay: '0.1s' }}
        >
          Alfalfa premium, <span className="text-neon-400">directo de nuestro campo</span> a tu tranquera
        </h1>

        <p
          className="mt-6 max-w-xl text-lg text-white/85 animate-fade-up sm:text-xl"
          style={{ animationDelay: '0.2s' }}
        >
          Retiro en tranquera (FCA) en Gregoria Pérez de Denis, Santa Fe. Sin
          intermediarios: nosotros producimos y cargamos, vos ponés el
          transporte y te llevás el mejor precio de campo.
        </p>

        <div
          className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up"
          style={{ animationDelay: '0.3s' }}
        >
          <WhatsAppButton />
          <a
            href="#calidad"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-white"
          >
            Ver ficha de calidad
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
