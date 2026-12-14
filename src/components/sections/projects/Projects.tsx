import { useCallback, useRef, useState } from 'react'
import { applications, projectCategories, websites } from '../../../data/projects'
import { panelId, tabId } from '../../../lib/tabs'
import type { ProjectCategory } from '../../../types/content'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { Reveal } from '../../ui/Reveal'
import { SectionHeading } from '../../ui/SectionHeading'
import { TabList } from '../../ui/Tabs'
import { ApplicationCaseFiles } from './ApplicationCaseFile'
import { WebsiteShowcase } from './WebsiteShowcase'

const PREFIX = 'work'
const total = applications.length + websites.length

export function Projects() {
  const [category, setCategory] = useState<ProjectCategory>('applications')
  const activeMeta = projectCategories.find((c) => c.id === category)
  const panelsRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  // When switching category deep in a long list, bring the new list's start into view.
  const changeCategory = useCallback(
    (next: ProjectCategory) => {
      setCategory(next)
      const panels = panelsRef.current
      if (!panels) return
      const offset = (barRef.current?.getBoundingClientRect().bottom ?? 0) + 24
      const top = panels.getBoundingClientRect().top
      if (top < offset) {
        window.scrollTo({ top: window.scrollY + top - offset, behavior: reducedMotion ? 'auto' : 'smooth' })
      }
    },
    [reducedMotion],
  )

  return (
    <section id="work" aria-labelledby="work-title" className="relative py-24 sm:py-32 lg:py-40">
      <div className="container-page">
        <SectionHeading
          id="work"
          index="03"
          kicker="Selected projects"
          title={
            <>
              Selected <em className="italic">work</em>
              <sup className="ml-2 align-super font-mono text-[0.2em] font-normal tracking-normal text-signal-600">
                ({String(total).padStart(2, '0')})
              </sup>
            </>
          }
          intro="Two kinds of work: complex web applications with real workflows behind them, and marketing websites built for clients."
        />

        <div ref={barRef} className="relative z-20 mt-14 lg:sticky lg:top-(--nav-height) lg:mt-20">
          <Reveal className="flex flex-col gap-4 border-b border-pine-700/15 py-4 lg:-mx-12 lg:flex-row lg:items-center lg:justify-between lg:bg-bone-100/85 lg:px-12 lg:backdrop-blur-xl">
            <TabList
              items={projectCategories.map((c) => ({
                id: c.id,
                label: (
                  <>
                    <span className="sm:hidden">{c.shortLabel}</span>
                    <span className="hidden sm:inline">{c.label}</span>
                  </>
                ),
                meta: String(c.count).padStart(2, '0'),
              }))}
              active={category}
              onChange={changeCategory}
              idPrefix={PREFIX}
              label="Project categories"
              className="shrink-0"
            />
            <p className="max-w-xl text-[0.92rem] leading-relaxed text-muted lg:max-w-md lg:text-right" aria-live="polite">
              {activeMeta?.description}
            </p>
          </Reveal>
        </div>

        <div ref={panelsRef} className="mt-14 lg:mt-20">
          {projectCategories.map(({ id }) => (
            <div
              key={id}
              role="tabpanel"
              id={panelId(PREFIX, id)}
              aria-labelledby={tabId(PREFIX, id)}
              hidden={id !== category}
              className="animate-[panel-in_0.8s_var(--ease-out-expo)]"
            >
              {id === 'applications' ? (
                <ApplicationCaseFiles projects={applications} />
              ) : (
                <WebsiteShowcase projects={websites} />
              )}
            </div>
          ))}
        </div>

        <Reveal className="mt-16 flex items-start gap-3 border-t border-pine-700/20 pt-5 text-[0.88rem] text-muted">
          <span className="label-mono shrink-0 text-pine-700">Note</span>
          <p>
            The source code for these projects is in private repositories, so each project links to the live product
            instead. Web applications open on their sign-in screens.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
