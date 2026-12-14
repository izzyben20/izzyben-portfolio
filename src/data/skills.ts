import type { SkillGroup, SkillLayer } from '../types/content'

/**
 * Every item here appears in the CV. The stack is presented as layers,
 * from what the user sees down to what connects the product to other systems.
 */
export const skillLayers: SkillLayer[] = [
  {
    id: 'interface',
    layer: 'L5',
    name: 'Interface & styling',
    note: 'What the user sees and touches',
    items: ['HTML5', 'CSS3', 'Tailwind CSS', 'Material UI', 'Styled Components', 'Sass', 'Bootstrap'],
  },
  {
    id: 'application',
    layer: 'L4',
    name: 'Languages & frameworks',
    note: 'How the interface is built',
    items: ['TypeScript', 'JavaScript (ES6+)', 'React.js', 'Next.js'],
  },
  {
    id: 'state',
    layer: 'L3',
    name: 'State & forms',
    note: 'How the interface remembers and validates',
    items: ['Redux / Redux Toolkit', 'React Query (TanStack Query)', 'Zustand', 'React Hook Form', 'Zod'],
  },
  {
    id: 'data',
    layer: 'L2',
    name: 'Data & transport',
    note: 'How it talks to the backend',
    items: ['REST APIs', 'GraphQL', 'Webhooks'],
  },
  {
    id: 'integrations',
    layer: 'L1',
    name: 'Integrations & output',
    note: 'How it connects to everything else',
    items: [
      'Third-party SDKs (Appetize.io)',
      'Browser extension integration',
      'GitHub · Jira · Trello · Asana · Linear',
      'Reporting & export: CSV · PDF · Excel',
    ],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'practice',
    name: 'Engineering practice',
    items: [
      'Frontend component architecture',
      'State management',
      'Responsive web development',
      'Code review',
      'Agile delivery',
      'Product documentation',
    ],
  },
  {
    id: 'domain',
    name: 'Testing & QA domain',
    items: [
      'Test case management',
      'Automated browser regression testing',
      'Mobile emulation testing',
      'API testing',
      'AI-driven testing agents',
      'Defect reporting',
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Jira', 'Trello', 'Slack', 'GitBook', 'Google Suite'],
  },
]

/** Core stack shown in the marquee band. */
export const coreStack: string[] = ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Redux Toolkit', 'React Query', 'GraphQL', 'Webhooks']
