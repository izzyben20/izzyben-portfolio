import { cn } from '../../lib/cn'

interface LogoMarkProps {
  className?: string
  /** `dark` draws the mark in pine (for light surfaces); `light` in bone. */
  tone?: 'dark' | 'light'
  title?: string
}

/**
 * The I/O mark: a bar for "I", a broken ring for "O", and a signal
 * block bridging the gap, so input flows into output.
 */
export function LogoMark({ className, tone = 'dark', title }: LogoMarkProps) {
  const ink = tone === 'dark' ? 'var(--color-pine-700)' : 'var(--color-bone-100)'

  return (
    <svg
      viewBox="0 0 48 48"
      className={cn('shrink-0', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <rect x="8" y="10" width="6" height="28" fill={ink} />
      <path d="M20.94 19.77A10 10 0 1 1 20.94 28.23" fill="none" stroke={ink} strokeWidth="6" />
      <rect
        x="17"
        y="21"
        width="6"
        height="6"
        fill="var(--color-signal-500)"
        className="origin-[20px_24px] transition-transform duration-500 ease-(--ease-out-back) group-hover:rotate-90"
      />
    </svg>
  )
}

interface LogoProps {
  tone?: 'dark' | 'light'
  className?: string
}

export function Logo({ tone = 'dark', className }: LogoProps) {
  return (
    <span className={cn('group inline-flex items-center gap-2.5', className)}>
      <LogoMark tone={tone} className="size-9" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.15rem] font-medium tracking-tight',
            tone === 'dark' ? 'text-pine-800' : 'text-bone-100',
          )}
        >
          Isaac Oyedele
        </span>
        <span
          className={cn(
            'mt-1 font-mono text-[0.6rem] tracking-[0.18em] uppercase',
            tone === 'dark' ? 'text-muted' : 'text-pine-200',
          )}
        >
          I/O — Frontend
        </span>
      </span>
    </span>
  )
}
