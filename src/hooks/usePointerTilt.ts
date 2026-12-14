import { useEffect, type RefObject } from 'react'

interface TiltOptions {
  /** Maximum rotation in degrees. */
  max?: number
  disabled?: boolean
}

/**
 * Writes pointer-driven tilt to CSS custom properties (--tilt-x, --tilt-y,
 * --glare-x, --glare-y) on the element. Updates are batched per animation
 * frame and nothing re-renders in React.
 */
export function usePointerTilt(ref: RefObject<HTMLElement | null>, { max = 10, disabled = false }: TiltOptions = {}) {
  useEffect(() => {
    const node = ref.current
    if (!node || disabled) return
    // Only for fine pointers: touch devices keep the idle swing.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let frame = 0
    let px = 0.5
    let py = 0.5

    const apply = () => {
      frame = 0
      node.style.setProperty('--tilt-x', `${((0.5 - py) * max).toFixed(2)}deg`)
      node.style.setProperty('--tilt-y', `${((px - 0.5) * max).toFixed(2)}deg`)
      node.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`)
      node.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`)
    }

    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect()
      px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
      py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
      node.dataset.tilting = 'true'
      if (!frame) frame = requestAnimationFrame(apply)
    }

    const onLeave = () => {
      px = 0.5
      py = 0.5
      delete node.dataset.tilting
      if (!frame) frame = requestAnimationFrame(apply)
    }

    node.addEventListener('pointermove', onMove)
    node.addEventListener('pointerleave', onLeave)
    return () => {
      node.removeEventListener('pointermove', onMove)
      node.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ref, max, disabled])
}
