import { useEffect, useRef, type CSSProperties } from 'react'
import { navItems, profile } from '../../data/profile'
import { socialLinks } from '../../data/social-links'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { cn } from '../../lib/cn'
import { ArrowUpRightIcon, DownloadIcon } from '../icons'

interface MobileMenuProps {
  id: string
  open: boolean
  onClose: () => void
  activeId: string | null
}

export function MobileMenu({ id, open, onClose, activeId }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  useFocusTrap(panelRef, open, onClose)

  // Lock page scroll behind the open menu.
  useEffect(() => {
    if (!open) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [open])

  return (
    <div
      id={id}
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      hidden={!open}
      className="fixed inset-x-0 top-(--nav-height) bottom-0 overflow-y-auto bg-pine-800 text-bone-100 lg:hidden"
    >
      <div className="blueprint-dark flex min-h-full flex-col px-5 pt-8 pb-10 sm:px-8">
        <p className="label-mono text-pine-200">Index</p>
        <ul className="mt-4 border-t border-bone-100/15">
          {navItems.map((item, i) => (
            <li
              key={item.id}
              className={cn('border-b border-bone-100/15', open && 'motion-safe:animate-[menu-in_0.7s_var(--ease-out-expo)_both]')}
              style={{ animationDelay: `${i * 60}ms` } as CSSProperties}
            >
              <a
                href={`#${item.id}`}
                onClick={onClose}
                aria-current={activeId === item.id ? 'location' : undefined}
                className="group flex items-baseline justify-between py-4"
              >
                <span className="font-display text-[2.6rem] leading-none font-light tracking-tight group-aria-[current]:italic">
                  {item.label}
                </span>
                <span className="font-mono text-xs text-signal-400">{item.index}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-10">
          <a
            href={profile.cv.href}
            download={profile.cv.fileName}
            className="flex h-14 items-center justify-between bg-signal-500 px-5 font-medium text-ink"
          >
            Download CV
            <DownloadIcon className="size-5" />
          </a>
          <ul className="mt-6 grid grid-cols-2 gap-3">
            {socialLinks
              .filter((link) => link.id !== 'email')
              .map(({ id: linkId, label, href, icon: LinkIcon }) => (
                <li key={linkId}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 items-center justify-between border border-bone-100/20 px-4 text-sm"
                  >
                    <span className="flex items-center gap-2">
                      <LinkIcon className="size-4" />
                      {label}
                    </span>
                    <ArrowUpRightIcon className="size-4 text-signal-400" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
          </ul>
          <p className="label-mono mt-6 text-pine-200">
            {profile.location} · {profile.coordinates}
          </p>
        </div>
      </div>
    </div>
  )
}
