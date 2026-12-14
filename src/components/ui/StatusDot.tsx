import { cn } from '../../lib/cn'

/** A small live indicator. Pulses unless the user prefers reduced motion. */
export function StatusDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block size-2 shrink-0 rounded-full bg-current animate-pulse-dot', className)}
    />
  )
}
