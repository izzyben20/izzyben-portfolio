import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  id: string
  index: string
  kicker: string
  title: ReactNode
  intro?: ReactNode
  tone?: 'light' | 'dark'
  className?: string
  aside?: ReactNode
}

/** Editorial section header: a mono index rule, then a display title. */
export function SectionHeading({ id, index, kicker, title, intro, tone = 'light', className, aside }: SectionHeadingProps) {
  const dark = tone === 'dark'

  return (
    <header className={cn('relative', className)}>
      <Reveal
        className={cn(
          'flex items-center gap-4 border-t pt-4',
          dark ? 'border-bone-100/20 text-pine-200' : 'border-pine-700/25 text-muted',
        )}
      >
        <span className={cn('label-mono', dark ? 'text-signal-400' : 'text-pine-700')}>({index})</span>
        <span className="label-mono">{kicker}</span>
        <span aria-hidden="true" className="label-mono ml-auto hidden sm:inline">
          § {id}
        </span>
      </Reveal>

      <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-8" delay={80}>
          <h2
            id={`${id}-title`}
            className={cn(
              'font-display text-display-lg font-light tracking-[-0.035em]',
              dark ? 'text-bone-50' : 'text-pine-800',
            )}
          >
            {title}
          </h2>
        </Reveal>
        {intro || aside ? (
          <Reveal className="lg:col-span-4" delay={160}>
            {intro ? (
              <p className={cn('max-w-md text-[1.05rem] leading-relaxed', dark ? 'text-pine-100' : 'text-ink-soft')}>
                {intro}
              </p>
            ) : null}
            {aside}
          </Reveal>
        ) : null}
      </div>
    </header>
  )
}
