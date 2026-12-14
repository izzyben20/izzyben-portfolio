import { Fragment } from 'react'
import { AsteriskIcon } from '../icons'

interface MarqueeProps {
  items: string[]
  label: string
}

/**
 * An endless, CSS-only ticker. The track is duplicated for a seamless loop,
 * the copy is hidden from assistive tech, and the list is exposed once.
 */
export function Marquee({ items, label }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} aria-label={hidden ? undefined : label} className="flex shrink-0 items-center">
      {items.map((item) => (
        <Fragment key={item}>
          <li className="px-6 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-light italic tracking-tight whitespace-nowrap">
            {item}
          </li>
          <li aria-hidden="true" className="text-signal-500">
            <AsteriskIcon className="size-7" strokeWidth={2} />
          </li>
        </Fragment>
      ))}
    </ul>
  )

  return (
    <div className="group relative flex overflow-hidden mask-x-from-90% mask-x-to-100%">
      <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
