import type { PropsWithChildren, ReactNode } from 'react'

type SectionTone = 'light' | 'earth' | 'alfalfa'

const toneClasses: Record<SectionTone, string> = {
  light: 'bg-white text-alfalfa-950',
  earth: 'bg-earth-50 text-alfalfa-950',
  alfalfa: 'bg-alfalfa-950 text-white',
}

interface SectionRootProps extends PropsWithChildren {
  id?: string
  tone?: SectionTone
  className?: string
}

function Root({ id, tone = 'light', className = '', children }: SectionRootProps) {
  return (
    <section id={id} className={`${toneClasses[tone]} scroll-mt-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">{children}</div>
    </section>
  )
}

function Eyebrow({ children }: PropsWithChildren) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-alfalfa-100 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-alfalfa-700">
      {children}
    </span>
  )
}

function Title({ children }: PropsWithChildren) {
  return (
    <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
      {children}
    </h2>
  )
}

function Subtitle({ children }: PropsWithChildren) {
  return <p className="mt-4 max-w-2xl text-lg text-current/70">{children}</p>
}

interface HeaderProps extends PropsWithChildren {
  align?: 'left' | 'center'
}

function Header({ align = 'left', children }: HeaderProps) {
  return (
    <div className={`flex flex-col ${align === 'center' ? 'items-center text-center mx-auto' : 'items-start'}`}>
      {children}
    </div>
  )
}

interface BadgeIconProps {
  icon: ReactNode
  className?: string
}

function IconBadge({ icon, className = '' }: BadgeIconProps) {
  return (
    <div
      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-alfalfa-600/10 text-alfalfa-600 ${className}`}
    >
      {icon}
    </div>
  )
}

export const Section = Object.assign(Root, { Eyebrow, Title, Subtitle, Header, IconBadge })
