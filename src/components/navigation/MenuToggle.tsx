import { cn } from '../../lib/cn'

interface MenuToggleProps {
  open: boolean
  onToggle: () => void
  controls: string
}

/** Two-line toggle that morphs into a cross. */
export function MenuToggle({ open, onToggle, controls }: MenuToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? 'Close menu' : 'Open menu'}
      className="relative z-10 flex size-11 items-center justify-center border border-pine-700/30 text-pine-800 lg:hidden"
    >
      <span aria-hidden="true" className="relative block h-3 w-5">
        <span
          className={cn(
            'absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-(--ease-out-expo)',
            open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0',
          )}
        />
        <span
          className={cn(
            'absolute left-0 h-[1.5px] bg-current transition-all duration-500 ease-(--ease-out-expo)',
            open ? 'top-1/2 w-full -translate-y-1/2 -rotate-45' : 'bottom-0 w-3/5',
          )}
        />
      </span>
    </button>
  )
}
