import { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/cn'
import { CheckIcon, CopyIcon } from '../icons'

type CopyState = 'idle' | 'copied' | 'error'

interface CopyButtonProps {
  value: string
  label: string
  className?: string
  /** `light` for light surfaces, `dark` for dark ones. */
  tone?: 'light' | 'dark'
}

/** Copies a value to the clipboard and announces the result politely. */
export function CopyButton({ value, label, className, tone = 'light' }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setState('copied')
    } catch {
      setState('error')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 2200)
  }

  const text = state === 'copied' ? 'Copied' : state === 'error' ? 'Copy failed' : 'Copy'

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        'inline-flex h-11 items-center gap-2 border px-4 font-mono text-[0.75rem] tracking-wide transition-colors duration-300',
        tone === 'light'
          ? 'border-ink/30 text-ink hover:bg-ink hover:text-signal-500'
          : 'border-bone-100/25 text-bone-100 hover:border-bone-100 hover:bg-bone-100 hover:text-ink',
        className,
      )}
    >
      {state === 'copied' ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{label}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {state === 'copied' ? 'Email address copied to clipboard' : state === 'error' ? 'Could not copy the email address' : ''}
      </span>
    </button>
  )
}
