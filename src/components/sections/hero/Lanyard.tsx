import { useId, useMemo, useRef } from 'react'
import portrait from '../../../assets/images/isaac-portrait.webp'
import { profile } from '../../../data/profile'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { usePointerTilt } from '../../../hooks/usePointerTilt'
import { createBarcode } from '../../../lib/barcode'
import { cn } from '../../../lib/cn'
import { LogoMark } from '../../brand/Logo'
import './lanyard.css'

const STRAP_TEXT = 'ISAAC OYEDELE  ✦  FRONTEND ENGINEER  ✦  I/O  ✦  '

/** Woven strap: dark edge, stitched border and the repeating text along the path. */
function Strap({ d, id }: { d: string; id: string }) {
  return (
    <g>
      <path d={d} stroke="var(--color-signal-700)" strokeWidth="27" />
      <path d={d} stroke="var(--color-signal-500)" strokeWidth="24" />
      <path d={d} stroke="var(--color-signal-700)" strokeOpacity=".45" strokeWidth="20" strokeDasharray="2.5 2.5" />
      <path d={d} stroke="var(--color-signal-500)" strokeWidth="18" />
      <path id={id} d={d} stroke="none" />
      <text
        fill="var(--color-pine-800)"
        fontFamily="var(--font-mono)"
        fontSize="8.5"
        fontWeight="500"
        letterSpacing="1.6"
        dominantBaseline="central"
      >
        <textPath href={`#${id}`}>{STRAP_TEXT.repeat(4)}</textPath>
      </text>
    </g>
  )
}

function LanyardStraps() {
  const uid = useId().replace(/:/g, '')
  return (
    <svg className="lanyard-straps" viewBox="0 0 200 420" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-metal`} x1="0" x2="1">
          <stop offset="0" stopColor="#8b918e" />
          <stop offset=".35" stopColor="#eef0ee" />
          <stop offset=".6" stopColor="#a9afac" />
          <stop offset="1" stopColor="#6b716e" />
        </linearGradient>
      </defs>
      {/* Back strap first, so the front one overlaps it where they meet */}
      <Strap id={`${uid}-r`} d="M164 -12 L109 412" />
      <Strap id={`${uid}-l`} d="M36 -12 L91 412" />
      {/* Crimp ferrule that joins both strap ends */}
      <rect x="74" y="398" width="52" height="22" rx="3" fill={`url(#${uid}-metal)`} />
      <path d="M78 405h44M78 413h44" stroke="#5d625f" strokeOpacity=".5" strokeWidth="1" />
    </svg>
  )
}

/** Swivel ring and trigger hook that pass through the badge holder's slot. */
function LanyardClip() {
  const uid = useId().replace(/:/g, '')
  return (
    <svg className="lanyard-clip" viewBox="0 0 60 84" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-steel`} x1="0" x2="1">
          <stop offset="0" stopColor="#7c827f" />
          <stop offset=".4" stopColor="#f3f4f2" />
          <stop offset=".7" stopColor="#a4aaa7" />
          <stop offset="1" stopColor="#5f6562" />
        </linearGradient>
      </defs>
      {/* Swivel */}
      <rect x="24" y="0" width="12" height="12" rx="2" fill={`url(#${uid}-steel)`} />
      <circle cx="30" cy="21" r="9" stroke={`url(#${uid}-steel)`} strokeWidth="4" />
      {/* Trigger hook body */}
      <path
        d="M22 32h16a3 3 0 0 1 3 3v26c0 9-5 17-11 17s-11-8-11-17V35a3 3 0 0 1 3-3Z"
        fill={`url(#${uid}-steel)`}
        stroke="#4d5350"
        strokeOpacity=".35"
      />
      <path d="M30 44v22" stroke="#4d5350" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
      <path d="M25 36h10" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function Barcode() {
  const bars = useMemo(() => createBarcode('ISAAC-OYEDELE-FE', 200), [])
  return (
    <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="h-[2.1em] w-full" aria-hidden="true" focusable="false">
      {bars.map((bar, i) => (
        <rect key={i} x={bar.x} y="0" width={bar.width} height="40" fill="var(--color-ink)" />
      ))}
    </svg>
  )
}

interface LanyardProps {
  className?: string
}

/**
 * Art-directed ID badge: woven strap, steel clip, clear vinyl holder and a
 * printed card with the real portrait. It drops in on load, swings gently
 * while idle and tilts in 3D under a fine pointer.
 */
export function Lanyard({ className }: LanyardProps) {
  const tiltRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  usePointerTilt(tiltRef, { max: 14, disabled: reducedMotion })

  return (
    <figure className={cn('lanyard', className)}>
      <figcaption className="sr-only">
        An illustrated conference-style ID badge on an orange lanyard, showing a photo of {profile.name},{' '}
        {profile.role.toLowerCase()} based in {profile.location}.
      </figcaption>

      <div className="lanyard-swing">
        <LanyardStraps />
        <LanyardClip />

        <div ref={tiltRef} className="badge-tilt">
          <div className="badge-holder">
            <span aria-hidden="true" className="badge-slot" />

            <div className="badge-card" aria-hidden="true">
              {/* Header band */}
              <div className="flex items-center justify-between bg-pine-700 px-[1em] py-[0.7em] text-bone-100">
                <span className="flex items-center gap-[0.5em]">
                  <LogoMark tone="light" className="size-[1.9em]" />
                  <span className="font-mono text-[0.6em] leading-tight tracking-[0.16em]">
                    ENGINEERING
                    <br />
                    PASS
                  </span>
                </span>
                <span className="text-right font-mono text-[0.6em] leading-tight tracking-[0.16em] text-pine-200">
                  NO. 001
                  <br />
                  <span className="text-signal-400">ALL AREAS</span>
                </span>
              </div>

              {/* Portrait */}
              <div className="relative mx-[1em] mt-[1em] overflow-hidden bg-pine-900">
                <img
                  src={portrait}
                  alt=""
                  width={600}
                  height={800}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-square w-full object-cover object-[50%_30%]"
                />
                <span className="badge-photo-marks" />
                <span className="absolute bottom-[0.6em] left-[0.6em] bg-bone-50/90 px-[0.45em] py-[0.2em] font-mono text-[0.55em] tracking-[0.14em] text-pine-800">
                  FIG. 01 — LAGOS
                </span>
                <span className="absolute top-0 right-0 bg-signal-500 px-[0.5em] py-[0.25em] font-mono text-[0.55em] font-medium tracking-[0.14em] text-ink">
                  FRONTEND
                </span>
              </div>

              {/* Identity */}
              <div className="px-[1em] pt-[0.85em]">
                <p className="font-display text-[2.05em] leading-[0.92] font-normal tracking-[-0.03em] text-pine-800">
                  Isaac <span className="italic">Oyedele</span>
                </p>
                <p className="mt-[0.55em] font-mono text-[0.62em] tracking-[0.18em] text-muted">
                  FRONTEND ENGINEER · SCANDIUM SYSTEMS
                </p>
              </div>

              <dl className="mx-[1em] mt-[0.8em] grid grid-cols-2 border-t border-pine-700/20 font-mono text-[0.6em] tracking-[0.08em]">
                {[
                  ['BASE', 'Lagos, NG'],
                  ['SINCE', 'Dec 2022'],
                  ['STACK', 'React · TS'],
                  ['FOCUS', 'Complex SaaS'],
                ].map(([term, value], i) => (
                  <div
                    key={term}
                    className={cn('border-b border-pine-700/20 py-[0.55em]', i % 2 === 1 && 'border-l pl-[0.8em]')}
                  >
                    <dt className="text-muted">{term}</dt>
                    <dd className="mt-[0.15em] text-[1.15em] text-ink">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex items-end gap-[0.8em] px-[1em] pt-[0.8em] pb-[1em]">
                <div className="flex-1">
                  <Barcode />
                  <p className="mt-[0.3em] font-mono text-[0.5em] tracking-[0.3em] text-muted">IO · 2212 · FE · LOS</p>
                </div>
                <span className="badge-holo">
                  <span className="font-display text-[0.8em] italic">I/O</span>
                </span>
              </div>
            </div>

            <span aria-hidden="true" className="badge-glare" />
          </div>
        </div>
      </div>
    </figure>
  )
}
