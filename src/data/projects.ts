import type { ApplicationProject, ProjectCategory, ProjectImage, WebsiteProject } from '../types/content'

import boctrust from '../assets/images/projects/boctrust-admin-dashboard.webp'
import boctrustSm from '../assets/images/projects/boctrust-admin-dashboard-760.webp'
import century from '../assets/images/projects/century-software.webp'
import centurySm from '../assets/images/projects/century-software-760.webp'
import rova from '../assets/images/projects/dashboard-rovaai.webp'
import rovaSm from '../assets/images/projects/dashboard-rovaai-760.webp'
import testpod from '../assets/images/projects/dashboard-testpod.webp'
import testpodSm from '../assets/images/projects/dashboard-testpod-760.webp'
import eeAgro from '../assets/images/projects/ee-agro-farms.webp'
import eeAgroSm from '../assets/images/projects/ee-agro-farms-760.webp'
import jollof from '../assets/images/projects/jollofplus-website.webp'
import jollofSm from '../assets/images/projects/jollofplus-website-760.webp'
import open from '../assets/images/projects/openbybaobab.webp'
import openSm from '../assets/images/projects/openbybaobab-760.webp'
import scandium from '../assets/images/projects/scandium-dashboard.webp'
import scandiumSm from '../assets/images/projects/scandium-dashboard-760.webp'

/** All screenshots share the same capture size (1440 × 728, plus a 760px variant). */
const shot = (src: string, srcSmall: string, alt: string): ProjectImage => ({
  src,
  srcSmall,
  width: 1440,
  height: 728,
  alt,
})

/*
 * Stacks for each project were checked against the public production bundles,
 * and responsibilities for the Scandium Systems products come from the CV.
 * None of these repositories is public, so no project links to source code.
 */

export const applications: ApplicationProject[] = [
  {
    id: 'rova-ai',
    category: 'applications',
    name: 'Rova AI',
    descriptor: 'Autonomous AI testing agent',
    status: 'Current focus',
    summary:
      'An autonomous, AI-powered software testing platform. Users point an agent at a web app URL or a mobile build, give it context and instructions, and the agent decides which tests to run and runs them.',
    role: 'Frontend engineer, contributing to the frontend of the product.',
    challenges: [
      'Designing interfaces for directing an agent that acts on its own, rather than a tool the user drives step by step.',
      'Two different ways in: submitting a web application URL, or uploading a mobile application build.',
      'Keeping the interface in sync with the agent through webhooks that enable real-time, two-way communication.',
    ],
    responsibilities: [
      'Agent workflows for engaging AI-driven testing capabilities',
      'Web testing flow: submitting an application URL',
      'Mobile testing flow: uploading application builds',
      'Interfaces for supplying testing context and instructions',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Webhooks'],
    url: 'https://app.rova.qa/',
    urlLabel: 'app.rova.qa',
    requiresSignIn: true,
    image: shot(rova, rovaSm, 'Rova AI dashboard overview showing flake resistance, success rate, executions and recent test runs'),
    theme: { primary: '#4F2BF0', secondary: '#16C47F', onPrimary: '#FFFFFF' },
  },
  {
    id: 'testpod',
    category: 'applications',
    name: 'TestPod',
    descriptor: 'Test management platform',
    summary:
      'A test management platform where QA teams create, organise and run manual test cases, link defects to external issue trackers, and report on their testing activity.',
    role: 'Responsible for the frontend development of the application.',
    challenges: [
      'Many connected records (test cases, runs, plans and defects), each with its own create, edit and manage workflow.',
      'Connecting to five external issue trackers (GitHub, Jira, Trello, Asana and Linear) for defect reporting.',
      "Importing a team's existing test cases and mapping arbitrary fields onto TestPod's internal structure.",
    ],
    responsibilities: [
      'Test case management and execution workflows',
      'AI-assisted test case generation interfaces',
      'Upload and field-mapping flows for imports',
      'Reporting and export to CSV, PDF and Excel',
      'Webhook-powered notifications and comments',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'Webhooks', 'Issue-tracker APIs', 'React Query'],
    url: 'https://app.testpod.io/',
    urlLabel: 'app.testpod.io',
    requiresSignIn: true,
    image: shot(testpod, testpodSm, 'TestPod dashboard with manual and automated test case counts, automation coverage and trend charts'),
    theme: { primary: '#0B5BD3', secondary: '#1FC8A0', onPrimary: '#FFFFFF' },
  },
  {
    id: 'scandium',
    category: 'applications',
    name: 'Scandium',
    descriptor: 'Automated testing platform',
    summary:
      'An automated software testing platform for developers and QA engineers, covering browser regression tests, API tests, test suites, scheduled runs and mobile testing on virtual devices.',
    role: 'Frontend engineer who helped build the platform from scratch.',
    challenges: [
      'Embedding a third-party mobile emulator (Appetize.io) so users can upload Android and iOS builds and run tests on virtual devices.',
      'Bringing a browser extension into the wider platform to support automated browser regression testing.',
      'Scheduling test suites to run daily, weekly or at a set time.',
    ],
    responsibilities: [
      'Independently owned the Appetize.io frontend integration',
      'Test suite creation, management and scheduling',
      'Browser extension integration',
      'Early frontend work on API testing',
      'UI foundations with React and Material UI',
    ],
    stack: ['React', 'JavaScript', 'Material UI', 'Appetize.io', 'React Query'],
    url: 'https://app.getscandium.com/',
    urlLabel: 'app.getscandium.com',
    requiresSignIn: true,
    image: shot(
      scandium,
      scandiumSm,
      'Scandium dashboard showing test cases, local and remote runs, API runs and a table of the latest runs',
    ),
    theme: { primary: '#1A56C4', secondary: '#22C1D6', onPrimary: '#FFFFFF' },
  },
  {
    id: 'boctrust',
    category: 'applications',
    name: 'Boctrust Admin Dashboard',
    descriptor: 'Cheetah by Boctrust · internal tooling',
    summary:
      "Cheetah, the administration dashboard for Boctrust Microfinance Bank's internal team. It is restricted to authorized personnel, so the public view stops at the administrator sign-in.",
    role: 'Frontend engineer on the administration dashboard.',
    challenges: [
      'Internal tooling for a regulated financial institution, where access is limited to authorized staff.',
      'Administrator sign-in and authentication as the entry point to the whole tool.',
    ],
    responsibilities: ['Frontend development of the admin dashboard', 'Administrator authentication interface'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'React Query', 'React Hook Form', 'SSE'],
    url: 'https://prod.boctrustmfb.com/auth/login',
    urlLabel: 'prod.boctrustmfb.com',
    requiresSignIn: true,
    image: shot(boctrust, boctrustSm, 'Cheetah by Boctrust administrator sign-in screen with an illustrated piggy bank'),
    theme: { primary: '#132B45', secondary: '#2EB8B8', onPrimary: '#FFFFFF' },
  },
]

export const websites: WebsiteProject[] = [
  {
    id: 'jollof-plus',
    category: 'websites',
    name: 'Jollof+',
    client: 'Baobab Microfinance Bank',
    descriptor: 'Digital banking · marketing site',
    summary:
      'The marketing website for Jollof+, the digital banking app from Baobab Microfinance Bank, which offers savings and loans from a CBN-licensed lender.',
    contributions: [
      'Responsive build of the marketing pages',
      'Personal and Business audience switch',
      'Product and resources navigation menus',
      'App Store and Google Play download paths',
    ],
    stack: ['Next.js', 'Tailwind CSS'],
    url: 'https://www.jollofplus.ng/',
    urlLabel: 'jollofplus.ng',
    image: shot(jollof, jollofSm, 'Jollof+ homepage: "Unlock the Power of Finance" with a pink savings jar illustration'),
    theme: { primary: '#2E0B4A', secondary: '#F0368F', onPrimary: '#FFFFFF' },
  },
  {
    id: 'ee-agro',
    category: 'websites',
    name: 'EE Agro Farms',
    client: 'EE Agro Farms',
    descriptor: 'Agriculture · brand site',
    summary:
      'A story-led website for EE Agro Farms, Nigerian soybean specialists, covering the farm, its crops, its people and its partners.',
    contributions: [
      'Editorial, full-bleed photographic hero',
      'Story-driven section structure across the site',
      'Responsive layouts from mobile to wide screens',
      'Clear calls to action for partners and buyers',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS'],
    url: 'https://ee-agro.com/',
    urlLabel: 'ee-agro.com',
    image: shot(eeAgro, eeAgroSm, 'EE Agro Farms homepage: "Rooted in the soil. Growing possibilities." over a soybean field'),
    theme: { primary: '#1C3F2C', secondary: '#E2C47E', onPrimary: '#FFFFFF' },
  },
  {
    id: 'century-software',
    category: 'websites',
    name: 'Century Software',
    client: 'Century Software',
    descriptor: 'Software studio · company site',
    summary:
      'The company website for Century Software, which designs, builds and maintains web platforms, mobile apps and go-to-market technology, with particular depth in fintech.',
    contributions: [
      'Bold typographic hero with a layered architecture illustration',
      'Numbered section navigation',
      'Responsive build across breakpoints',
      'Contact-led conversion paths',
    ],
    stack: ['Next.js', 'Tailwind CSS'],
    url: 'https://centurysoftware.dev/',
    urlLabel: 'centurysoftware.dev',
    image: shot(century, centurySm, 'Century Software homepage: "Software, shipped with conviction." beside an isometric layered system diagram'),
    theme: { primary: '#0A1433', secondary: '#3D7BFF', onPrimary: '#FFFFFF' },
  },
  {
    id: 'open-by-baobab',
    category: 'websites',
    name: 'Open by Baobab',
    client: 'Baobab',
    descriptor: 'Digital lending · marketing site',
    summary:
      'The marketing website for OPEN by Baobab, a digital lending platform for Nigerian salary earners, business owners, students and everyday consumers.',
    contributions: [
      'Responsive marketing pages',
      'Rotating hero showcase',
      'Product, resources and help navigation',
      'Apply-now journeys throughout the site',
    ],
    stack: ['Next.js', 'Tailwind CSS'],
    url: 'https://open-app-xi.vercel.app/',
    urlLabel: 'open-app-xi.vercel.app',
    image: shot(open, openSm, 'OPEN by Baobab homepage: "Get the loan you need. When you need it." with a portrait in a circular frame'),
    theme: { primary: '#C2126B', secondary: '#4A1A5C', onPrimary: '#FFFFFF' },
  },
]

export interface ProjectCategoryMeta {
  id: ProjectCategory
  label: string
  shortLabel: string
  description: string
  count: number
}

export const projectCategories: ProjectCategoryMeta[] = [
  {
    id: 'applications',
    label: 'Web applications',
    shortLabel: 'Apps',
    description:
      'Complex SaaS products with real workflows, integrations and state. These are products I have contributed to, mostly as part of the team at Scandium Systems.',
    count: applications.length,
  },
  {
    id: 'websites',
    label: 'Marketing websites',
    shortLabel: 'Websites',
    description:
      'Client-facing websites I developed: responsive, typographic and built to turn visitors into customers.',
    count: websites.length,
  },
]
