import { cn } from '../../../lib/cn'
import type { ProjectImage } from '../../../types/content'
import { LockIcon } from '../../icons'

interface BrowserFrameProps {
  image: ProjectImage
  urlLabel: string
  tone?: 'light' | 'dark'
  sizes: string
  className?: string
}

/** Minimal browser chrome around a real screenshot of the live site. */
export function BrowserFrame({ image, urlLabel, tone = 'light', sizes, className }: BrowserFrameProps) {
  const dark = tone === 'dark'

  return (
    <div
      className={cn(
        'relative overflow-hidden border',
        dark ? 'border-bone-100/15 bg-pine-950' : 'border-pine-700/20 bg-bone-50',
        className,
      )}
    >
      <div
        className={cn(
          'flex h-9 items-center gap-3 border-b px-3.5',
          dark ? 'border-bone-100/10 bg-pine-950' : 'border-pine-700/15 bg-bone-50',
        )}
      >
        <span aria-hidden="true" className="flex gap-1.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className={cn('size-2.5 rounded-full', dark ? 'bg-bone-100/20' : 'bg-pine-700/20')} />
          ))}
        </span>
        <span
          className={cn(
            'mx-auto flex h-6 max-w-[70%] min-w-0 items-center gap-1.5 px-3 font-mono text-[0.68rem]',
            dark ? 'bg-bone-100/5 text-pine-200' : 'bg-bone-200/70 text-muted',
          )}
        >
          <LockIcon className="size-3 shrink-0" />
          <span className="truncate">{urlLabel}</span>
        </span>
        <span aria-hidden="true" className="w-[42px]" />
      </div>
      <div className="overflow-hidden">
        <img
          src={image.src}
          srcSet={`${image.srcSmall} 760w, ${image.src} 1440w`}
          sizes={sizes}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className="block aspect-[1440/728] w-full object-cover object-top transition-transform duration-[1.4s] ease-(--ease-out-expo) group-hover:scale-[1.035]"
        />
      </div>
    </div>
  )
}
