import { profile } from '../../data/profile'
import { socialLinks } from '../../data/social-links'
import { useInView } from '../../hooks/useInView'
import { useLocalTime } from '../../hooks/useLocalTime'
import { ArrowUpRightIcon, ClockIcon, DownloadIcon, MailIcon, MapPinIcon } from '../icons'
import { ButtonLink } from '../ui/ButtonLink'
import { CopyButton } from '../ui/CopyButton'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'

const channels = socialLinks.filter((link) => link.id !== 'email')

export function Contact() {
  const time = useLocalTime(profile.timeZone)
  const { ref, inView } = useInView<HTMLHeadingElement>({ threshold: 0.3 })

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-clip bg-pine-900 py-24 text-bone-100 sm:py-32 lg:py-40"
    >
      {/* Oversized mark in the background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className="pointer-events-none absolute -right-[12vw] -bottom-[18vw] w-[62vw] max-w-[56rem] text-bone-100/[0.05]"
      >
        <rect x="8" y="10" width="6" height="28" fill="currentColor" />
        <path d="M20.94 19.77A10 10 0 1 1 20.94 28.23" fill="none" stroke="currentColor" strokeWidth="6" />
      </svg>

      <div className="container-page relative">
        <Reveal className="flex items-center gap-4 border-t border-bone-100/20 pt-4">
          <span className="label-mono text-signal-400">(05)</span>
          <span className="label-mono text-pine-200">Contact</span>
          <span className="label-mono ml-auto hidden text-pine-200 sm:inline">§ contact</span>
        </Reveal>

        <h2
          id="contact-title"
          ref={ref}
          data-visible={inView}
          className="mt-12 max-w-[16ch] font-display text-[clamp(2.9rem,8vw,8.5rem)] leading-[0.92] font-light tracking-[-0.045em] text-bone-50 lg:mt-16"
        >
          <SplitText text="Got a complex product?" className="block" />
          <SplitText text="Let’s make it clear." startIndex={4} className="block text-signal-400 italic" />
        </h2>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <p className="max-w-xl text-[1.12rem] leading-relaxed text-pine-100">
              Whether you’re hiring for a frontend or software engineering role, or you need someone to own a
              difficult interface, I’d like to hear from you. Email is the quickest way to reach me.
            </p>

            <div className="mt-10">
              <p className="label-mono text-pine-200">Write to</p>
              <a
                href={`mailto:${profile.email}`}
                className="group mt-2 inline-flex max-w-full items-center gap-3 font-display text-[clamp(1.45rem,4.6vw,3.6rem)] leading-tight font-normal tracking-[-0.02em] break-all text-bone-50 transition-colors hover:text-signal-300"
              >
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 ease-(--ease-out-expo) group-hover:bg-[length:100%_2px]">
                  {profile.email}
                </span>
                <ArrowUpRightIcon className="size-[0.7em] shrink-0 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`mailto:${profile.email}?subject=Hello%20Isaac`} variant="accent" icon={MailIcon} size="lg">
                Send an email
              </ButtonLink>
              <CopyButton value={profile.email} label="Copy email address" tone="dark" className="h-14" />
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <ul className="border-t border-bone-100/20">
              {channels.map(({ id, label, handle, href, icon: LinkIcon }) => (
                <li key={id}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center justify-between gap-4 overflow-hidden border-b border-bone-100/20 py-5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 origin-bottom scale-y-0 bg-signal-500 transition-transform duration-500 ease-(--ease-out-expo) group-hover:scale-y-100"
                    />
                    <span className="relative flex items-center gap-4 transition-[color,padding] duration-500 group-hover:pl-4 group-hover:text-ink">
                      <LinkIcon className="size-6" />
                      <span>
                        <span className="block font-display text-[1.6rem] leading-none">{label}</span>
                        <span className="mt-1 block font-mono text-[0.75rem] opacity-75">{handle}</span>
                      </span>
                    </span>
                    <ArrowUpRightIcon className="relative size-6 transition-all duration-500 group-hover:-translate-x-4 group-hover:text-ink" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={profile.cv.href}
                  download={profile.cv.fileName}
                  className="group relative flex items-center justify-between gap-4 overflow-hidden border-b border-bone-100/20 py-5"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 bg-signal-500 transition-transform duration-500 ease-(--ease-out-expo) group-hover:scale-y-100"
                  />
                  <span className="relative flex items-center gap-4 transition-[color,padding] duration-500 group-hover:pl-4 group-hover:text-ink">
                    <DownloadIcon className="size-6" />
                    <span>
                      <span className="block font-display text-[1.6rem] leading-none">Curriculum vitae</span>
                      <span className="mt-1 block font-mono text-[0.75rem] opacity-75">PDF · 2 pages</span>
                    </span>
                  </span>
                  <ArrowUpRightIcon className="relative size-6 rotate-90 transition-all duration-500 group-hover:-translate-x-4 group-hover:text-ink" />
                </a>
              </li>
            </ul>

            <dl className="mt-8 grid grid-cols-2 gap-6 font-mono text-[0.78rem]">
              <div>
                <dt className="flex items-center gap-1.5 text-pine-200">
                  <MapPinIcon className="size-3.5" /> BASED IN
                </dt>
                <dd className="mt-1.5 text-bone-50">{profile.location}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-pine-200">
                  <ClockIcon className="size-3.5" /> LOCAL TIME
                </dt>
                <dd className="mt-1.5 text-bone-50">
                  <time>{time}</time> WAT (UTC+1)
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
