import { useState } from 'react'
import { experience } from '../../data/experience'
import { cn } from '../../lib/cn'
import { panelId, tabId } from '../../lib/tabs'
import type { Contribution, ProductTrack, Role } from '../../types/content'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { StatusDot } from '../ui/StatusDot'
import { TabList } from '../ui/Tabs'
import { TagList } from '../ui/Tag'

function ContributionList({ items }: { items: Contribution[] }) {
  return (
    <ul className="border-t border-bone-100/15">
      {items.map((item, i) => (
        <li
          key={item.label}
          className="grid gap-x-6 gap-y-1.5 border-b border-bone-100/15 py-4 sm:grid-cols-[13rem_1fr]"
        >
          <p className="flex items-baseline gap-3 text-[0.95rem] font-medium text-bone-50">
            <span className="font-mono text-[0.65rem] text-signal-400">{String(i + 1).padStart(2, '0')}</span>
            {item.label}
          </p>
          <p className="text-[0.96rem] leading-relaxed text-pine-100">{item.detail}</p>
        </li>
      ))}
    </ul>
  )
}

function ProductTracks({ products }: { products: ProductTrack[] }) {
  const [active, setActive] = useState(products[0]?.id ?? '')
  const prefix = 'product'

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="label-mono text-pine-200">Products · {products.length} tracks</p>
        <TabList
          items={products.map((p) => ({
            id: p.id,
            label: p.name,
            meta: p.current ? 'NOW' : undefined,
          }))}
          active={active}
          onChange={setActive}
          idPrefix={prefix}
          label="Scandium Systems products"
          tone="dark"
        />
      </div>

      {products.map((product) => (
        <div
          key={product.id}
          role="tabpanel"
          id={panelId(prefix, product.id)}
          aria-labelledby={tabId(prefix, product.id)}
          hidden={product.id !== active}
          tabIndex={0}
          className="mt-6 animate-[panel-in_0.7s_var(--ease-out-expo)] focus-visible:outline-offset-8"
        >
          <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h4 className="font-display text-[2rem] leading-none font-light tracking-tight text-bone-50 italic">
              {product.name}
            </h4>
            <p className="text-pine-100">{product.tagline}</p>
          </div>
          <p className="label-mono mb-4 text-signal-400">{product.responsibility}</p>
          <ContributionList items={product.contributions} />
        </div>
      ))}
    </div>
  )
}

function Period({ role }: { role: Role }) {
  const current = role.end === 'Present'
  return (
    <p className="flex items-center gap-2.5 font-mono text-[0.78rem] tracking-wide text-pine-100">
      {current ? <StatusDot className="text-signal-500" /> : null}
      <time>{role.start}</time>
      <span aria-hidden="true" className="h-px w-6 bg-current opacity-50" />
      <span className="sr-only">to</span>
      <span className={cn(current && 'text-signal-400')}>{role.end}</span>
    </p>
  )
}

function PrimaryRole({ role }: { role: Role }) {
  return (
    <article aria-labelledby={`${role.id}-name`} className="relative">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        <div>
          <h3
            id={`${role.id}-name`}
            className="font-display text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[0.95] font-light tracking-[-0.03em] text-bone-50"
          >
            {role.company}
          </h3>
          <p className="mt-3 text-[1.05rem] font-medium text-signal-400">{role.position}</p>
        </div>
        <Period role={role} />
      </div>

      <p className="mt-6 max-w-2xl text-[1.08rem] leading-relaxed text-pine-100">{role.summary}</p>

      {role.products ? <ProductTracks products={role.products} /> : null}

      {role.highlights ? (
        <div className="mt-14">
          <p className="label-mono text-pine-200">Delivery & collaboration</p>
          <ul className="mt-4 grid gap-px bg-bone-100/10 sm:grid-cols-2">
            {role.highlights.map((item) => (
              <li key={item.label} className="bg-pine-800 p-5">
                <p className="font-medium text-bone-50">{item.label}</p>
                <p className="mt-1.5 text-[0.93rem] leading-relaxed text-pine-100">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-10">
        <TagList items={role.technologies} tone="dark" label={`Technologies at ${role.company}`} />
      </div>
    </article>
  )
}

function EarlierRole({ role }: { role: Role }) {
  return (
    <article
      aria-labelledby={`${role.id}-name`}
      className="group grid gap-4 border-t border-bone-100/15 py-8 transition-colors md:grid-cols-[1fr_1.4fr] md:gap-10"
    >
      <div>
        <Period role={role} />
        <h3
          id={`${role.id}-name`}
          className="mt-3 font-display text-[1.75rem] leading-tight font-light tracking-tight text-bone-50 transition-colors group-hover:text-signal-300"
        >
          {role.company}
        </h3>
        <p className="mt-1 text-[0.95rem] text-signal-400">{role.position}</p>
      </div>
      <div>
        <p className="leading-relaxed text-pine-100">{role.summary}</p>
        <div className="mt-4">
          <TagList items={role.technologies} tone="dark" label={`Technologies at ${role.company}`} />
        </div>
      </div>
    </article>
  )
}

export function Experience() {
  const [primary, ...earlier] = experience

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="blueprint-dark relative overflow-hidden bg-pine-800 py-24 text-bone-100 sm:py-32 lg:py-40"
    >
      {/* Oversized background numeral */}
      <span
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -top-[0.12em] -right-[0.06em] font-display text-[clamp(14rem,34vw,36rem)] leading-none font-light text-bone-100/[0.07] select-none"
      >
        02
      </span>

      <div className="container-page relative">
        <SectionHeading
          id="experience"
          index="02"
          kicker="Experience"
          tone="dark"
          title={
            <>
              Three products, <em className="text-signal-400 italic">one</em> team.
            </>
          }
          intro="Frontend engineering across automated, managed and AI-powered testing products, plus the internships that got me started."
        />

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          {/* Timeline rail */}
          <Reveal className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-[calc(var(--nav-height)+2rem)]">
              <p className="label-mono text-pine-200">Timeline</p>
              <ol className="relative mt-6 space-y-8 border-l border-bone-100/20 pl-6">
                {experience.map((role, i) => (
                  <li key={role.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute top-1.5 -left-[1.72rem] size-2.5 border',
                        i === 0 ? 'border-signal-500 bg-signal-500' : 'border-bone-100/50 bg-pine-800',
                      )}
                    />
                    <p className="font-mono text-[0.72rem] text-pine-200">
                      {role.start} — {role.end}
                    </p>
                    <p className="mt-1 text-[0.95rem] text-bone-50">{role.company}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <div className="lg:col-span-9">
            {primary ? (
              <Reveal>
                <PrimaryRole role={primary} />
              </Reveal>
            ) : null}

            <div className="mt-20">
              <Reveal>
                <p className="label-mono mb-2 text-pine-200">Earlier experience</p>
              </Reveal>
              {earlier.map((role, i) => (
                <Reveal key={role.id} delay={i * 100}>
                  <EarlierRole role={role} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
