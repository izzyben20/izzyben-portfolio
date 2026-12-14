import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface TagProps {
  children: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}

/** Compact technical label: mono, hairline border, no pill-rounding. */
export function Tag({ children, tone = 'light', className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center border px-2 py-1 font-mono text-[0.7rem] leading-none tracking-wide',
        tone === 'light' ? 'border-pine-700/20 text-pine-800' : 'border-bone-100/20 text-bone-100',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function TagList({ items, tone, label }: { items: string[]; tone?: 'light' | 'dark'; label: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Tag tone={tone}>{item}</Tag>
        </li>
      ))}
    </ul>
  )
}
