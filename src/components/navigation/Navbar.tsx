import { useCallback, useEffect, useState } from 'react'
import { navItems, profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../lib/cn'
import { Logo } from '../brand/Logo'
import { DownloadIcon } from '../icons'
import { MenuToggle } from './MenuToggle'
import { MobileMenu } from './MobileMenu'

const sectionIds = navItems.map((item) => item.id)

export function Navbar() {
  const scrolled = useScrolled(24)
  const active = useActiveSection(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  // Close the mobile menu if the viewport grows past the breakpoint.
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 64rem)')
    const onChange = (e: MediaQueryListEvent) => e.matches && setMenuOpen(false)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Scroll progress hairline — CSS scroll-driven */}
      <div aria-hidden="true" className="scroll-progress absolute inset-x-0 top-0 z-10 h-0.5 bg-signal-500" />

      <div
        className={cn(
          'border-b transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled || menuOpen
            ? 'border-pine-700/15 bg-bone-100/80 backdrop-blur-xl backdrop-saturate-150'
            : 'border-transparent bg-transparent',
        )}
      >
        <nav aria-label="Primary" className="container-page flex h-(--nav-height) items-center justify-between gap-6">
          <a href="#top" className="relative z-10 -m-1 p-1" aria-label="Isaac Oyedele — back to top">
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'group relative flex items-baseline gap-1.5 px-3.5 py-2 text-[0.92rem] transition-colors',
                      isActive ? 'text-pine-800' : 'text-ink-soft hover:text-pine-800',
                    )}
                  >
                    <span className="font-mono text-[0.62rem] text-muted transition-colors group-hover:text-signal-600">
                      {item.index}
                    </span>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-3.5 -bottom-px h-px origin-left bg-signal-500 transition-transform duration-500 ease-(--ease-out-expo)',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={profile.cv.href}
              download={profile.cv.fileName}
              className="group hidden h-10 items-center gap-2 border border-pine-700/30 px-4 text-[0.88rem] font-medium text-pine-800 transition-colors duration-300 hover:border-pine-700 hover:bg-pine-700 hover:text-bone-50 sm:inline-flex"
            >
              Download CV
              <DownloadIcon className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <MenuToggle open={menuOpen} onToggle={() => setMenuOpen((o) => !o)} controls="mobile-menu" />
          </div>
        </nav>
      </div>

      <MobileMenu id="mobile-menu" open={menuOpen} onClose={closeMenu} activeId={active} />
    </header>
  )
}
