import type { ReactNode, SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Accessible name. When omitted the icon is treated as decorative. */
  title?: string
  size?: number | string
}

interface IconBaseProps extends IconProps {
  children: ReactNode
}

/**
 * Base for every icon in the system: 24-unit grid, 1.5 stroke,
 * round joins, `currentColor` so icons inherit their context colour.
 */
export function Icon({ title, size = '1em', children, strokeWidth = 1.5, ...rest }: IconBaseProps) {
  const labelled = Boolean(title)

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={labelled ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
      {...rest}
    >
      {labelled ? <title>{title}</title> : null}
      {children}
    </svg>
  )
}
