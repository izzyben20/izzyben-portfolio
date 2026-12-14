import { profile } from '../../data/profile'
import { socialLinks } from '../../data/social-links'
import { Logo } from '../brand/Logo'
import { ArrowUpIcon } from '../icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-bone-100/10 bg-pine-950 text-pine-100">
      <div className="container-page py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-sm font-mono text-[0.78rem] leading-relaxed text-pine-200">
              <span className="text-signal-400">{'<I/O>'}</span> input: complex problems
              <br />
              <span className="pl-[3.6em]">output: clear interfaces</span>
              <br />
              <span className="text-signal-400">{'</I/O>'}</span>
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {socialLinks.map(({ id, label, href, icon: LinkIcon }) => {
                const external = id !== 'email'
                return (
                  <li key={id}>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-flex items-center gap-2 py-1 text-[0.95rem] text-bone-100 transition-colors hover:text-signal-400"
                    >
                      <LinkIcon className="size-4" />
                      {label}
                      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col-reverse gap-6 border-t border-bone-100/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.72rem] tracking-wide text-pine-300">
            © {year} {profile.name}. Set in Fraunces &amp; Geist. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.14em] text-bone-100 uppercase transition-colors hover:text-signal-400"
          >
            Back to top
            <ArrowUpIcon className="size-4 transition-transform duration-300 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  )
}
