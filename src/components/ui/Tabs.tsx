import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useRovingTabs } from '../../hooks/useRovingTabs'
import { cn } from '../../lib/cn'
import { panelId, tabId } from '../../lib/tabs'

export interface TabItem<T extends string> {
  id: T
  label: ReactNode
  meta?: ReactNode
}

interface TabListProps<T extends string> {
  items: TabItem<T>[]
  active: T
  onChange: (id: T) => void
  idPrefix: string
  label: string
  tone?: 'light' | 'dark'
  className?: string
}


/**
 * ARIA tablist with a sliding indicator. The indicator is measured from the
 * active tab, again on resize, so it works with any label width.
 */
export function TabList<T extends string>({
  items,
  active,
  onChange,
  idPrefix,
  label,
  tone = 'light',
  className,
}: TabListProps<T>) {
  const ids = items.map((item) => item.id)
  const { register, onKeyDown } = useRovingTabs(ids, active, onChange)
  const listRef = useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null)
  const dark = tone === 'dark'

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const measure = () => {
      const tab = list.querySelector<HTMLElement>(`#${CSS.escape(tabId(idPrefix, active))}`)
      if (tab) setIndicator({ x: tab.offsetLeft, w: tab.offsetWidth })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [active, idPrefix])

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      className={cn(
        'relative isolate inline-flex max-w-full overflow-x-auto border p-1 [scrollbar-width:none]',
        dark ? 'border-bone-100/20' : 'border-pine-700/25 bg-bone-50/60',
        className,
      )}
    >
      {indicator ? (
        <span
          aria-hidden="true"
          className={cn(
            'absolute top-1 bottom-1 left-0 -z-10 transition-[transform,width] duration-500 ease-(--ease-out-expo)',
            dark ? 'bg-signal-500' : 'bg-pine-700',
          )}
          style={{ width: indicator.w, transform: `translateX(${indicator.x}px)` }}
        />
      ) : null}
      {items.map((item) => {
        const selected = item.id === active
        return (
          <button
            key={item.id}
            ref={register(item.id)}
            id={tabId(idPrefix, item.id)}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={panelId(idPrefix, item.id)}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={onKeyDown}
            className={cn(
              'flex min-h-11 shrink-0 items-center gap-2.5 px-4 text-[0.92rem] whitespace-nowrap transition-colors duration-300 sm:px-5',
              selected
                ? dark
                  ? 'text-ink'
                  : 'text-bone-50'
                : dark
                  ? 'text-bone-100/75 hover:text-bone-50'
                  : 'text-ink-soft hover:text-pine-800',
            )}
          >
            {item.label}
            {item.meta ? (
              <span className={cn('font-mono text-[0.68rem]', selected ? 'opacity-80' : 'opacity-60')}>{item.meta}</span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
