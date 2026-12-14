import { useCallback, useRef, type KeyboardEvent } from 'react'

/**
 * Keyboard behaviour for an ARIA tablist: arrow keys, Home and End move
 * focus and selection (automatic activation).
 */
export function useRovingTabs<T extends string>(ids: readonly T[], active: T, onChange: (id: T) => void) {
  const tabRefs = useRef(new Map<T, HTMLButtonElement>())

  const register = useCallback(
    (id: T) => (node: HTMLButtonElement | null) => {
      if (node) tabRefs.current.set(id, node)
      else tabRefs.current.delete(id)
    },
    [],
  )

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      const index = ids.indexOf(active)
      let next: number

      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          next = (index + 1) % ids.length
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          next = (index - 1 + ids.length) % ids.length
          break
        case 'Home':
          next = 0
          break
        case 'End':
          next = ids.length - 1
          break
        default:
          return
      }

      event.preventDefault()
      const nextId = ids[next]
      if (nextId === undefined) return
      onChange(nextId)
      tabRefs.current.get(nextId)?.focus()
    },
    [ids, active, onChange],
  )

  return { register, onKeyDown }
}
