import type { CSSProperties } from 'react'
import { profile } from '../../../data/profile'
import { socialLinks } from '../../../data/social-links'
import { useInView } from '../../../hooks/useInView'
import { yearsSince } from '../../../lib/date'
import { ArrowDownIcon, ArrowUpRightIcon, DownloadIcon } from '../../icons'
import { ButtonLink } from '../../ui/ButtonLink'
import { SplitText } from '../../ui/SplitText'
import { StatusDot } from '../../ui/StatusDot'
import { Lanyard } from './Lanyard'

const profileLinks = socialLinks.filter((link) => link.id !== 'email')

function HeroSpecs({ visible }: { visible: boolean }) {
  const years = yearsSince(profile.currentRoleStart)
  const specs = [
    { term: 'Role', value: 'Frontend Engineer, Scandium Systems Inc.' },
    { term: 'Since', value: `Dec 2022 · ${years}+ ${years === 1 ? 'year' : 'years'}` },
    { term: 'Products', value: 'Scandium · TestPod · Rova AI' },
    { term: 'Core stack', value: 'React · TypeScript · Next.js' },
  ]

  return (
    <dl className="grid grid-cols-2 border-t border-pine-700/20 lg:grid-cols-4">
      {specs.map(({ term, value }, i) => (
        <div
          key={term}
          className="reveal border-b border-pine-700/20 py-4 pr-4 odd:pr-4 even:border-l even:pl-4 lg:border-b-0 lg:border-l lg:pl-5 lg:first:border-l-0 lg:first:pl-0"
          data-visible={visible}
          style={{ '--reveal-delay': `${900 + i * 90}ms` } as CSSProperties}
        >
          <dt className="label-mono text-muted">{term}</dt>
          <dd className="mt-1.5 text-[0.95rem] leading-snug text-pine-800">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Hero() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0 })

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="blueprint relative overflow-hidden pt-(--nav-height) [background-position:-1px_-1px]"
    >
      {/* Technical annotations */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-pine-700/40">
        <span className="crosshair top-[calc(var(--nav-height)+1.5rem)] left-4 sm:left-6" />
        <span className="crosshair right-4 bottom-6 sm:right-6" />
        <span className="label-mono absolute top-1/2 left-3 hidden origin-left -translate-y-1/2 -rotate-90 text-[0.6rem] text-pine-700/50 xl:block">
          Portfolio / Index — {profile.coordinates}
        </span>
      </div>

      <div className="container-page relative grid min-h-[calc(100svh-var(--nav-height))] grid-cols-1 lg:grid-cols-12 lg:gap-x-8">
        {/* Copy column */}
        <div
          ref={ref}
          data-visible={inView}
          className="relative z-10 flex flex-col pt-10 sm:pt-16 lg:col-span-8 lg:pt-[clamp(3rem,11vh,8rem)] xl:col-span-7"
        >
          <p
            className="reveal inline-flex w-fit items-center gap-2.5 border border-pine-700/20 bg-bone-50/70 py-1.5 pr-3 pl-2.5 text-[0.8rem] text-ink-soft backdrop-blur"
            data-visible={inView}
          >
            <StatusDot className="text-signal-500" />
            <span className="label-mono text-[0.62rem] text-pine-700">Now</span>
            <span>{profile.currentFocus}</span>
          </p>

          <h1 id="hero-title" className="mt-8 sm:mt-10">
            <span className="label-mono mb-5 block text-muted">
              {profile.name} — {profile.role}, {profile.location}
            </span>
            <span className="block font-display text-[clamp(2.85rem,6.6vw,7.1rem)] leading-[0.93] font-light tracking-[-0.045em] text-pine-800">
              <SplitText text="Complex products," className="block" />
              <span className="block">
                <SplitText text="clear" startIndex={2} />{' '}
                <span className="relative inline-block italic [font-variation-settings:'SOFT'_100,'WONK'_1]">
                  <SplitText text="interfaces." startIndex={3} />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 24"
                    preserveAspectRatio="none"
                    className="hero-underline absolute -bottom-[0.06em] left-[0.04em] h-[0.16em] w-[96%] text-signal-500"
                  >
                    <path
                      d="M3 17C60 8 140 4 210 7c30 1 60 4 87 9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="7"
                      strokeLinecap="round"
                      pathLength={1}
                    />
                  </svg>
                </span>
              </span>
            </span>
          </h1>

          <p
            className="reveal mt-8 max-w-[34rem] text-[1.075rem] leading-relaxed text-ink-soft sm:text-lg"
            data-visible={inView}
            style={{ '--reveal-delay': '450ms' } as CSSProperties}
          >
            I build the frontends of data-heavy SaaS products. Since December 2022 I’ve worked across three testing
            products at <strong className="font-medium text-pine-800">Scandium Systems</strong>: an automated testing
            platform, a test management app and an autonomous AI testing agent. I specialise in{' '}
            <strong className="font-medium text-pine-800">React, TypeScript and Next.js</strong>, and I bring
            ownership of difficult workflows and third-party integrations to a team.
          </p>

          <div
            className="reveal mt-9 flex flex-wrap items-center gap-3"
            data-visible={inView}
            style={{ '--reveal-delay': '580ms' } as CSSProperties}
          >
            <ButtonLink href="#work" icon={ArrowDownIcon} size="lg">
              View My Work
            </ButtonLink>
            <ButtonLink
              href={profile.cv.href}
              download={profile.cv.fileName}
              variant="outline"
              icon={DownloadIcon}
              size="lg"
            >
              Download CV
            </ButtonLink>
          </div>

          <ul
            className="reveal mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9rem]"
            data-visible={inView}
            style={{ '--reveal-delay': '680ms' } as CSSProperties}
            aria-label="Profiles"
          >
            {profileLinks.map(({ id, label, handle, href, icon: LinkIcon }) => (
              <li key={id}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 py-1 text-ink-soft transition-colors hover:text-pine-800"
                >
                  <LinkIcon className="size-[1.05rem]" />
                  <span className="sr-only">{label}:</span>
                  <span className="underline decoration-pine-700/25 underline-offset-4 transition-colors group-hover:decoration-signal-500">
                    {handle}
                  </span>
                  <ArrowUpRightIcon className="size-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-14 pb-0 lg:pb-8">
            <HeroSpecs visible={inView} />
          </div>
        </div>

        {/* Badge column */}
        <div className="relative flex justify-center pt-36 pb-16 sm:pt-40 lg:col-span-4 lg:pt-0 lg:pb-0 xl:col-span-5">
          <Lanyard className="lg:absolute lg:top-[calc(var(--nav-height)*-1+1.5rem)] lg:left-1/2 lg:-translate-x-1/2" />
        </div>
      </div>
    </section>
  )
}
