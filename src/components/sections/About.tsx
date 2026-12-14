import { education } from '../../data/experience'
import { highlights, principles, profile } from '../../data/profile'
import { yearsSince } from '../../lib/date'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const journey = [
  { when: 'Background', what: 'HND, Civil Engineering' },
  { when: 'Apr–Jun 2021', what: 'Frontend Developer intern, Zuri' },
  { when: 'Aug 2021–Jan 2022', what: 'Mobile Web Specialist, GADS 2021' },
  { when: 'Dec 2022–now', what: 'Frontend Engineer, Scandium Systems' },
]

export function About() {
  const years = yearsSince(profile.currentRoleStart)

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 sm:py-32 lg:py-40">
      <div className="container-page">
        <SectionHeading
          id="about"
          index="01"
          kicker="About"
          title={
            <>
              At home in the <em className="font-normal text-pine-600 italic">complicated</em> parts.
            </>
          }
        />

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          {/* Pull quote + journey */}
          <div className="lg:col-span-5">
            <Reveal as="figure" className="relative">
              <span
                aria-hidden="true"
                className="absolute -top-10 -left-2 font-display text-[7rem] leading-none text-signal-500 select-none"
              >
                “
              </span>
              <blockquote className="relative font-display text-[clamp(1.6rem,2.6vw,2.35rem)] leading-[1.15] font-light tracking-[-0.02em] text-pine-800">
                I turn dense, data-heavy workflows into interfaces people can actually work in, and I take ownership
                of the integrations that make them hard.
              </blockquote>
            </Reveal>

            <Reveal delay={120} className="mt-14">
              <p className="label-mono text-muted">Route — so far</p>
              <ol className="mt-4 border-t border-pine-700/20">
                {journey.map((step, i) => (
                  <li
                    key={step.what}
                    className="group grid grid-cols-[auto_1fr] items-baseline gap-x-4 border-b border-pine-700/20 py-3.5 sm:grid-cols-[2rem_9.5rem_1fr]"
                  >
                    <span className="font-mono text-[0.7rem] text-signal-600">0{i + 1}</span>
                    <span className="label-mono text-muted sm:order-none">{step.when}</span>
                    <span className="col-start-2 text-[0.98rem] text-pine-800 sm:col-start-auto">{step.what}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          {/* Narrative */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal className="space-y-6 text-[1.06rem] leading-[1.75] text-ink-soft md:columns-2 md:gap-10 md:space-y-0 [&>p]:break-inside-avoid md:[&>p+p]:mt-6">
              <p>
                <span className="float-left mt-1.5 mr-2 font-display text-[3.6rem] leading-[0.8] text-pine-700">I</span>
                ’m a frontend engineer based in Lagos. For the past {years} years at Scandium Systems I’ve built the
                frontends of three products in the same domain: <em>Scandium</em>, an automated testing platform;{' '}
                <em>TestPod</em>, a test management application; and <em>Rova AI</em>, an autonomous AI testing agent.
              </p>
              <p>
                My strongest work is owning data-heavy workflows and third-party integrations on the frontend. On
                Scandium I independently owned the Appetize.io integration, embedding a mobile emulator so users can
                upload Android and iOS builds and test them on virtual devices.
              </p>
              <p>
                On TestPod I connected test management to GitHub, Jira, Trello, Asana and Linear, and built the
                import, field-mapping, reporting and export flows. Today I build the interfaces people use to direct
                Rova AI’s testing agent.
              </p>
              <p>
                My background is a Higher National Diploma in Civil Engineering. I moved into frontend through
                internships with Zuri and the Google Africa Developer Scholarship in 2021, and courses by Jonas
                Schmedtmann and Stephen Grider. Away from the keyboard: reading and football.
              </p>
            </Reveal>

            <Reveal delay={100} className="mt-10 flex flex-wrap gap-2">
              {education.map((item) => (
                <span key={item} className="border border-pine-700/20 px-2.5 py-1.5 text-[0.8rem] text-ink-soft">
                  {item}
                </span>
              ))}
            </Reveal>
          </div>
        </div>

        {/* By the record */}
        <div className="mt-24 lg:mt-32">
          <Reveal className="flex items-baseline justify-between gap-4 border-b border-pine-700/25 pb-4">
            <h3 className="label-mono text-pine-700">By the record</h3>
            <span className="label-mono hidden text-muted sm:inline">Figures from the CV, not estimates</span>
          </Reveal>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, i) => (
              <Reveal
                as="li"
                key={item.label}
                delay={i * 90}
                className="group relative border-b border-pine-700/20 py-8 sm:odd:pr-8 sm:even:border-l sm:even:pl-8 lg:border-b-0 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0"
              >
                <p className="font-display text-[clamp(4rem,7vw,6.5rem)] leading-none font-light tracking-[-0.05em] text-pine-800 transition-colors duration-500 group-hover:text-signal-600">
                  {item.value}
                </p>
                <p className="mt-3 text-[1rem] font-medium text-pine-800">{item.label}</p>
                <p className="mt-1.5 max-w-xs text-[0.92rem] leading-relaxed text-muted">{item.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Principles */}
        <div className="mt-24 grid gap-10 lg:mt-32 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <h3 className="font-display text-display-md font-light tracking-[-0.03em] text-pine-800">
              How I <em className="italic">work</em>
            </h3>
            <p className="mt-4 max-w-sm text-ink-soft">
              The habits behind the delivery, taken from how I work day to day at Scandium Systems.
            </p>
          </Reveal>
          <ol className="grid gap-px bg-pine-700/15 sm:grid-cols-2 lg:col-span-8">
            {principles.map((principle, i) => (
              <Reveal
                as="li"
                key={principle.title}
                delay={i * 80}
                className="group relative bg-bone-100 p-6 transition-colors duration-500 hover:bg-bone-50 sm:p-8"
              >
                <span className="font-mono text-[0.7rem] text-signal-600">P/0{i + 1}</span>
                <p className="mt-6 font-display text-[1.6rem] leading-tight font-normal tracking-tight text-pine-800">
                  {principle.title}
                </p>
                <p className="mt-3 text-[0.97rem] leading-relaxed text-ink-soft">{principle.detail}</p>
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-signal-500 transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-x-100"
                />
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
