import type { CSSProperties } from 'react'
import { cn } from '../../../lib/cn'
import type { WebsiteProject } from '../../../types/content'
import { ArrowUpRightIcon } from '../../icons'
import { Reveal } from '../../ui/Reveal'
import { TagList } from '../../ui/Tag'
import { BrowserFrame } from './BrowserFrame'

function WebsiteEntry({ project, index }: { project: WebsiteProject; index: number }) {
  const flipped = index % 2 === 1
  const number = String(index + 1).padStart(2, '0')
  const themeVars = {
    '--p-primary': project.theme.primary,
    '--p-secondary': project.theme.secondary,
  } as CSSProperties

  return (
    <article
      aria-labelledby={`${project.id}-title`}
      style={themeVars}
      className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8"
    >
      {/* Preview */}
      <Reveal className={cn('lg:col-span-7', flipped ? 'lg:order-2 lg:col-start-6' : 'xl:col-span-8')}>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="group relative block pr-3 pb-3 sm:pr-4 sm:pb-4"
        >
          {/* Offset registration plate in the client's colours */}
          <span
            className="absolute inset-0 top-3 left-3 bg-(--p-primary) transition-transform duration-700 ease-(--ease-out-expo) group-hover:translate-x-1.5 group-hover:translate-y-1.5 sm:top-4 sm:left-4"
          >
            <span className="absolute right-3 bottom-3 h-1.5 w-12 bg-(--p-secondary)" />
          </span>
          <span className="relative block transition-transform duration-700 ease-(--ease-out-expo) group-hover:-translate-x-1 group-hover:-translate-y-1">
            <BrowserFrame
              image={project.image}
              urlLabel={project.urlLabel}
              sizes="(min-width: 1280px) 58vw, (min-width: 1024px) 55vw, 100vw"
            />
            <span className="absolute right-4 bottom-4 inline-flex translate-y-2 items-center gap-1.5 bg-ink px-3 py-2 font-mono text-[0.7rem] text-bone-50 opacity-0 transition-all duration-500 ease-(--ease-out-expo) group-hover:translate-y-0 group-hover:opacity-100">
              Open live site <ArrowUpRightIcon className="size-3.5" />
            </span>
          </span>
        </a>
      </Reveal>

      {/* Story */}
      <Reveal
        delay={120}
        className={cn('lg:col-span-5', flipped ? 'lg:order-1 lg:col-start-1' : 'xl:col-span-4')}
      >
        <div className="flex items-end justify-between gap-4 border-b border-pine-700/20 pb-4">
          <span className="font-display text-[4.5rem] leading-[0.8] font-light tracking-[-0.05em] text-(--p-primary)">
            {number}
          </span>
          <span className="label-mono pb-1 text-right text-muted">{project.descriptor}</span>
        </div>

        <h3
          id={`${project.id}-title`}
          className="mt-6 font-display text-[clamp(2.2rem,3.6vw,3.25rem)] leading-[0.95] font-light tracking-[-0.03em] text-pine-800"
        >
          {project.name}
        </h3>
        <p className="label-mono mt-3 text-pine-600">Client · {project.client}</p>
        <p className="mt-5 leading-relaxed text-ink-soft">{project.summary}</p>

        <ul className="mt-6 space-y-2 text-[0.94rem] text-ink-soft" aria-label="Frontend work">
          {project.contributions.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-(--p-primary)" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <TagList items={project.stack} label={`${project.name} technology stack`} />
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link mt-8 inline-flex items-center gap-2 border-b border-pine-700/40 pb-1 font-medium text-pine-800 transition-colors hover:border-signal-500"
        >
          Visit live site
          <span className="font-mono text-[0.75rem] font-normal text-muted">{project.urlLabel}</span>
          <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </Reveal>
    </article>
  )
}

export function WebsiteShowcase({ projects }: { projects: WebsiteProject[] }) {
  return (
    <div className="space-y-24 lg:space-y-36">
      {projects.map((project, i) => (
        <WebsiteEntry key={project.id} project={project} index={i} />
      ))}
    </div>
  )
}
