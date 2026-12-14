import type { CSSProperties } from 'react'
import type { ApplicationProject } from '../../../types/content'
import { ArrowUpRightIcon, LockIcon } from '../../icons'
import { Reveal } from '../../ui/Reveal'
import { StatusDot } from '../../ui/StatusDot'
import { TagList } from '../../ui/Tag'
import { BrowserFrame } from './BrowserFrame'

function CaseFile({ project, index }: { project: ApplicationProject; index: number }) {
  const number = String(index + 1).padStart(2, '0')
  const themeVars = {
    '--p-primary': project.theme.primary,
    '--p-secondary': project.theme.secondary,
  } as CSSProperties

  return (
    <article
      aria-labelledby={`${project.id}-title`}
      style={themeVars}
      className="group relative overflow-hidden border border-pine-700 bg-pine-900 text-bone-100"
    >
      {/* Project-coloured light leak */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 size-[36rem] rounded-full bg-(--p-primary) opacity-25 blur-[120px] transition-opacity duration-700 group-hover:opacity-40"
      />

      {/* File header */}
      <header className="relative flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-bone-100/10 px-5 py-3 sm:px-8">
        <span className="label-mono text-signal-400">Case {number}</span>
        <span className="label-mono text-pine-200">{project.descriptor}</span>
        <span className="ml-auto flex items-center gap-4">
          {project.status ? (
            <span className="label-mono flex items-center gap-2 text-bone-50">
              <StatusDot className="text-signal-500" />
              {project.status}
            </span>
          ) : null}
          {project.requiresSignIn ? (
            <span className="label-mono hidden items-center gap-1.5 text-pine-200 sm:flex">
              <LockIcon className="size-3.5" /> Sign-in required
            </span>
          ) : null}
        </span>
      </header>

      <div className="relative grid grid-cols-1 gap-10 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
        {/* Intro */}
        <div className="lg:col-span-5">
          <h3
            id={`${project.id}-title`}
            className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.92] font-light tracking-[-0.035em] text-bone-50"
          >
            {project.name}
          </h3>
          <p className="mt-6 text-[1.04rem] leading-relaxed text-pine-100">{project.summary}</p>
          <p className="mt-6 border-l-2 border-(--p-secondary) pl-4 text-[0.95rem] text-bone-50">
            <span className="label-mono mb-1 block text-pine-200">My role</span>
            {project.role}
          </p>
        </div>

        {/* Preview */}
        <div className="lg:col-span-7">
          <div className="relative transition-transform duration-700 ease-(--ease-out-expo) group-hover:-translate-y-1">
            <BrowserFrame
              image={project.image}
              urlLabel={project.urlLabel}
              tone="dark"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)]"
            />
          </div>
        </div>

        {/* Dossier */}
        <div className="grid gap-px bg-bone-100/10 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-[1.2fr_1fr_0.8fr]">
          <section className="bg-pine-900 p-5 sm:p-6" aria-label="Engineering challenges">
            <p className="label-mono text-signal-400">Engineering challenges</p>
            <ul className="mt-4 space-y-3 text-[0.94rem] leading-relaxed text-pine-100">
              {project.challenges.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 bg-(--p-secondary)" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section className="bg-pine-900 p-5 sm:p-6" aria-label="What I worked on">
            <p className="label-mono text-signal-400">What I worked on</p>
            <ul className="mt-4 space-y-2.5 text-[0.94rem] text-bone-50">
              {project.responsibilities.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="font-mono text-pine-300">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <div className="flex flex-col bg-pine-900 p-5 sm:col-span-2 sm:p-6 lg:col-span-1">
            <p className="label-mono text-signal-400">Stack</p>
            <div className="mt-4">
              <TagList items={project.stack} tone="dark" label={`${project.name} technology stack`} />
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link mt-8 inline-flex items-center justify-between gap-3 bg-bone-50 px-4 py-3 font-medium text-ink transition-colors duration-300 hover:bg-signal-500 lg:mt-auto"
            >
              <span>
                Open live app
                <span className="block font-mono text-[0.7rem] font-normal text-muted group-hover/link:text-ink">
                  {project.urlLabel}
                </span>
              </span>
              <ArrowUpRightIcon className="size-5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              <span className="sr-only">(opens in a new tab{project.requiresSignIn ? '; sign-in required' : ''})</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export function ApplicationCaseFiles({ projects }: { projects: ApplicationProject[] }) {
  return (
    <div className="space-y-10 lg:space-y-14">
      {projects.map((project, i) => (
        <Reveal key={project.id} delay={i === 0 ? 0 : 60}>
          <CaseFile project={project} index={i} />
        </Reveal>
      ))}
    </div>
  )
}
