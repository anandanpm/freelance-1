import type { ReactNode } from 'react'
import Reveal from './Reveal'
import Badge from './Badge'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  action,
}: {
  eyebrow?: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  light?: boolean
  action?: ReactNode
}) {
  const alignClass = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <div className={`flex flex-col gap-5 ${alignClass} ${action ? 'md:flex-row md:items-end md:justify-between md:text-left' : ''}`}>
      <div className={`flex max-w-2xl flex-col gap-5 ${align === 'center' ? 'items-center text-center' : 'items-start text-left'}`}>
        {eyebrow && (
          <Reveal>
            <Badge>{eyebrow}</Badge>
          </Reveal>
        )}
        <Reveal delay={0.08}>
          <h2 className={`text-balance text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem] ${light ? 'text-white' : 'text-navy-950'}`}>
            {title}
          </h2>
        </Reveal>
        {description && (
          <Reveal delay={0.16}>
            <p className={`max-w-xl text-base leading-relaxed sm:text-lg ${light ? 'text-white/70' : 'text-navy-900/65'}`}>
              {description}
            </p>
          </Reveal>
        )}
      </div>
      {action && (
        <Reveal delay={0.2} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  )
}
