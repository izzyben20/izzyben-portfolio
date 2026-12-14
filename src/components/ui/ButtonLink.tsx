import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import type { IconComponent } from '../../types/content'

type Variant = 'primary' | 'accent' | 'outline' | 'outline-light'

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children: ReactNode
  variant?: Variant
  icon?: IconComponent
  /** Opens in a new tab with safe rel attributes and an SR hint. */
  external?: boolean
  size?: 'md' | 'lg'
}

const variants: Record<Variant, { base: string; fill: string }> = {
  primary: {
    base: 'bg-pine-700 text-bone-50 hover:text-ink',
    fill: 'bg-signal-500',
  },
  accent: {
    base: 'bg-signal-500 text-ink hover:text-bone-50',
    fill: 'bg-pine-700',
  },
  outline: {
    base: 'border border-pine-700/30 text-pine-800 hover:text-bone-50',
    fill: 'bg-pine-700',
  },
  'outline-light': {
    base: 'border border-bone-100/30 text-bone-100 hover:text-ink',
    fill: 'bg-bone-100',
  },
}

/**
 * The site's single button style, always rendered as a link because every CTA
 * here navigates or downloads. On hover a fill wipes in from the left and the
 * icon nudges forward.
 */
export function ButtonLink({
  href,
  children,
  variant = 'primary',
  icon: IconCmp,
  external = false,
  size = 'md',
  className,
  ...rest
}: ButtonLinkProps) {
  const v = variants[variant]

  return (
    <a
      href={href}
      className={cn(
        'group/btn relative isolate inline-flex items-center justify-center gap-3 overflow-hidden font-medium tracking-tight transition-colors duration-500 ease-(--ease-out-expo)',
        size === 'md' ? 'h-12 px-6 text-[0.95rem]' : 'h-14 px-7 text-base',
        v.base,
        className,
      )}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-500 ease-(--ease-out-expo) group-hover/btn:scale-x-100 group-focus-visible/btn:scale-x-100',
          v.fill,
        )}
      />
      <span>{children}</span>
      {IconCmp ? (
        <IconCmp className="size-[1.1em] transition-transform duration-500 ease-(--ease-out-expo) group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-px" />
      ) : null}
      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
    </a>
  )
}
