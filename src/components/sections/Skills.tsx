import type { CSSProperties } from 'react'
import { coreStack, skillGroups, skillLayers } from '../../data/skills'
import { Marquee } from '../ui/Marquee'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-hidden bg-bone-50 pb-24 sm:pb-32 lg:pb-40">
      {/* Core stack ticker */}
      <div className="border-y border-pine-700/15 py-6 text-pine-800">
        <Marquee items={coreStack} label="Core stack" />
      </div>

      <div className="container-page pt-24 sm:pt-32 lg:pt-36">
        <SectionHeading
          id="skills"
          index="04"
          kicker="Technical skills"
          title={
            <>
              A stack, in <em className="italic">layers</em>.
            </>
          }
          intro="Everything here comes from real work. There are no percentages or progress bars, just what I use and where it sits in a product."
        />

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          {/* Layered stack */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between border-b border-pine-700/25 pb-3">
              <p className="label-mono text-pine-700">Frontend stack</p>
              <p className="label-mono text-muted">Surface ↓ System</p>
            </div>
            <ol>
              {skillLayers.map((layer, i) => (
                <Reveal
                  as="li"
                  key={layer.id}
                  delay={i * 70}
                  style={{ '--step': i } as CSSProperties}
                  className="group relative border-b border-pine-700/15 lg:pl-[calc(var(--step)*1.75rem)]"
                >
                  <div className="relative grid gap-4 py-6 transition-colors duration-500 sm:grid-cols-[3.5rem_1fr] lg:grid-cols-[3.5rem_14rem_1fr] lg:items-baseline">
                    {/* Hover plate */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 -right-3 -left-3 -z-0 origin-bottom scale-y-0 bg-pine-700 transition-transform duration-500 ease-(--ease-out-expo) group-hover:scale-y-100"
                    />
                    <span className="relative font-mono text-[0.8rem] text-signal-600 transition-colors group-hover:text-signal-400">
                      {layer.layer}
                    </span>
                    <div className="relative">
                      <h3 className="font-display text-[1.65rem] leading-tight font-normal tracking-tight text-pine-800 transition-colors group-hover:text-bone-50">
                        {layer.name}
                      </h3>
                      <p className="mt-1 text-[0.85rem] text-muted transition-colors group-hover:text-pine-200">
                        {layer.note}
                      </p>
                    </div>
                    <ul className="relative flex flex-wrap gap-1.5 sm:col-start-2 lg:col-start-3" aria-label={layer.name}>
                      {layer.items.map((item) => (
                        <li
                          key={item}
                          className="border border-pine-700/20 bg-bone-50 px-2.5 py-1.5 font-mono text-[0.75rem] text-pine-800 transition-colors duration-300 group-hover:border-bone-100/25 group-hover:bg-transparent group-hover:text-bone-50"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Supporting groups */}
          <div className="space-y-12 lg:col-span-4 lg:pl-6">
            {skillGroups.map((group, i) => (
              <Reveal key={group.id} delay={i * 90}>
                <div className="flex items-baseline justify-between border-b border-pine-700/25 pb-3">
                  <h3 className="label-mono text-pine-700">{group.name}</h3>
                  <span className="font-mono text-[0.7rem] text-muted">{String(group.items.length).padStart(2, '0')}</span>
                </div>
                <ul className="mt-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="group/item flex items-center justify-between border-b border-dashed border-pine-700/15 py-2.5 text-[0.98rem] text-ink-soft transition-colors hover:text-pine-800"
                    >
                      {item}
                      <span
                        aria-hidden="true"
                        className="size-1.5 scale-0 bg-signal-500 transition-transform duration-300 group-hover/item:scale-100"
                      />
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
