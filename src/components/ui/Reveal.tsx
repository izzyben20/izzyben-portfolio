import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { cn } from '../../lib/cn'

type RevealElement = 'div' | 'li' | 'article' | 'p' | 'span' | 'header' | 'figure'

interface RevealProps {
  as?: RevealElement
  children: ReactNode
  className?: string
  /** Delay in ms, used to stagger siblings. */
  delay?: number
  style?: CSSProperties
}

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ as: Tag = 'div', children, className, delay = 0, style }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <Tag
      ref={ref as never}
      className={cn('reveal', className)}
      data-visible={inView}
      style={{ ...style, '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
