import type { CSSProperties } from 'react'
import { cn } from '../../lib/cn'

interface SplitTextProps {
  text: string
  className?: string
  wordClassName?: string
  /** Index offset, so several SplitText lines can share one stagger sequence. */
  startIndex?: number
}

/**
 * Splits a line into masked words that rise into place when an ancestor
 * has `data-visible="true"`. Screen readers get the plain sentence.
 */
export function SplitText({ text, className, wordClassName, startIndex = 0 }: SplitTextProps) {
  const words = text.split(' ')

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <span className={cn('split-word', wordClassName)} style={{ '--i': startIndex + i } as CSSProperties}>
              {word}
            </span>
            {i < words.length - 1 ? '\u00A0' : null}
          </span>
        ))}
      </span>
    </span>
  )
}
