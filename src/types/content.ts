import type { ComponentType, SVGProps } from 'react'

export type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { title?: string }>

export interface NavItem {
  id: SectionId
  label: string
  index: string
}

export type SectionId = 'about' | 'experience' | 'work' | 'skills' | 'contact'

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email'
  label: string
  handle: string
  href: string
  icon: IconComponent
}

export interface Profile {
  name: string
  firstName: string
  role: string
  location: string
  coordinates: string
  timeZone: string
  email: string
  website: string
  cv: { href: string; fileName: string }
  /** ISO year-month the current role started; used to compute tenure. */
  currentRoleStart: string
  currentFocus: string
}

/** A contribution as written in the CV: a short label and its detail. */
export interface Contribution {
  label: string
  detail: string
}

export interface ProductTrack {
  id: string
  name: string
  tagline: string
  responsibility: string
  current?: boolean
  contributions: Contribution[]
}

export interface Role {
  id: string
  company: string
  position: string
  start: string
  end: string
  location?: string
  summary: string
  kind: 'role' | 'internship'
  technologies: string[]
  products?: ProductTrack[]
  highlights?: Contribution[]
}

export type ProjectCategory = 'applications' | 'websites'

export interface ProjectImage {
  src: string
  srcSmall: string
  width: number
  height: number
  alt: string
}

export interface ProjectTheme {
  /** Main brand colour of the project, used for accent plates and numbering. */
  primary: string
  /** Secondary brand colour. */
  secondary: string
  /** Readable text colour on top of `primary`. */
  onPrimary: string
}

interface ProjectBase {
  id: string
  name: string
  category: ProjectCategory
  descriptor: string
  summary: string
  url: string
  urlLabel: string
  image: ProjectImage
  stack: string[]
  theme: ProjectTheme
}

export interface WebsiteProject extends ProjectBase {
  category: 'websites'
  client: string
  contributions: string[]
}

export interface ApplicationProject extends ProjectBase {
  category: 'applications'
  status?: string
  role: string
  challenges: string[]
  responsibilities: string[]
  /** True when the live URL leads to a sign-in screen. */
  requiresSignIn: boolean
}

export type Project = WebsiteProject | ApplicationProject

export interface SkillLayer {
  id: string
  layer: string
  name: string
  note: string
  items: string[]
}

export interface SkillGroup {
  id: string
  name: string
  items: string[]
}

export interface Highlight {
  value: string
  label: string
  detail: string
}

export interface Principle {
  title: string
  detail: string
}
