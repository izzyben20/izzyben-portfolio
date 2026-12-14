import type { Highlight, NavItem, Principle, Profile } from '../types/content'

export const profile: Profile = {
  name: 'Isaac Oyedele',
  firstName: 'Isaac',
  role: 'Frontend Engineer',
  location: 'Lagos, Nigeria',
  coordinates: '6.5244° N, 3.3792° E',
  timeZone: 'Africa/Lagos',
  email: 'isaacoyedele2@gmail.com',
  website: 'https://isaacoyedele.dev',
  cv: {
    href: '/cv/Isaac-Oyedele-CV.pdf',
    fileName: 'Isaac-Oyedele-CV.pdf',
  },
  currentRoleStart: '2022-12',
  currentFocus: 'Building Rova AI at Scandium Systems',
}

export const navItems: NavItem[] = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'work', label: 'Projects', index: '03' },
  { id: 'skills', label: 'Skills', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
]

/** Figures taken directly from the CV — nothing estimated or inflated. */
export const highlights: Highlight[] = [
  {
    value: '03',
    label: 'SaaS products',
    detail: 'Automated, managed and AI-powered testing, all within Scandium Systems.',
  },
  {
    value: '05',
    label: 'Tracker integrations',
    detail: 'GitHub, Jira, Trello, Asana and Linear, connected to TestPod.',
  },
  {
    value: '02',
    label: 'Mobile platforms',
    detail: 'Android and iOS builds running in the Appetize.io emulator I integrated.',
  },
  {
    value: '03',
    label: 'Export formats',
    detail: 'Reporting and data export to CSV, PDF and Excel.',
  },
]

/** How Isaac works, distilled from the "Delivery and Collaboration" section of the CV. */
export const principles: Principle[] = [
  {
    title: 'Own the hard integration',
    detail: 'Third-party SDKs, browser extensions and external trackers are where frontends get complicated. I take them on.',
  },
  {
    title: 'Stay close to the backend',
    detail: 'I work with backend engineers on the shape of the data so the interface and the API fit together cleanly.',
  },
  {
    title: 'Ship in sprints',
    detail: 'Sprint planning, stand-ups, retrospectives and code reviews, with bug fixes and enhancements alongside new work.',
  },
  {
    title: 'Write it down',
    detail: 'I write product documentation on GitBook for Scandium, TestPod and Rova AI, and help with user research.',
  },
]
