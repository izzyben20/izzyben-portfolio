import type { Role } from '../types/content'

/** Companies, positions and dates exactly as written in the CV. */
export const experience: Role[] = [
  {
    id: 'scandium-systems',
    company: 'Scandium Systems Inc.',
    position: 'Frontend Engineer',
    start: 'Dec 2022',
    end: 'Present',
    kind: 'role',
    summary:
      'Frontend engineering across three products within one organization: automated, managed and AI-powered testing.',
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Material UI',
      'Tailwind CSS',
      'Webhooks',
      'Appetize.io',
      'GitBook',
    ],
    products: [
      {
        id: 'rova-ai',
        name: 'Rova AI',
        tagline: 'Autonomous AI-powered software testing platform.',
        responsibility: 'Contributing to its frontend development.',
        current: true,
        contributions: [
          {
            label: 'Agent workflows',
            detail:
              'Develop frontend interfaces and workflows through which users engage AI-driven testing capabilities, directing an agent that autonomously executes relevant tests.',
          },
          { label: 'Web testing', detail: 'Build the user experience for submitting a web application URL for testing.' },
          { label: 'Mobile testing', detail: 'Build the workflows for uploading mobile application builds for testing.' },
          {
            label: 'Testing context',
            detail: 'Implement the interfaces through which users supply testing context and instructions.',
          },
          { label: 'Real-time communication', detail: 'Work on webhooks that enable real-time, two-way communication.' },
        ],
      },
      {
        id: 'testpod',
        name: 'TestPod',
        tagline: 'Test management platform.',
        responsibility: 'Responsible for the frontend development of the application.',
        contributions: [
          {
            label: 'Test case management',
            detail:
              'Built frontend workflows for creating, organizing, editing and managing manual test cases, with interfaces and UI components supporting test execution, testing activities and associated records.',
          },
          {
            label: 'Platform integrations',
            detail:
              'Worked on integrations with GitHub, Jira, Trello, Asana and Linear, connecting test management to external issue trackers and supporting defect reporting and management.',
          },
          {
            label: 'AI-assisted generation',
            detail:
              'Developed the frontend interfaces for AI-powered test case generation, enabling users to generate and manage test cases through AI-assisted workflows.',
          },
          {
            label: 'Import and field mapping',
            detail:
              "Built upload workflows and field-mapping interfaces that map existing test case data to TestPod's internal structure and support generating structured test cases from imports.",
          },
          {
            label: 'Reporting and export',
            detail:
              'Implemented reporting and data export in CSV, PDF and Excel formats, with interfaces for presenting and exporting testing information.',
          },
          { label: 'Notifications and comments', detail: 'Used webhooks to power the notification and comments modules.' },
        ],
      },
      {
        id: 'scandium',
        name: 'Scandium',
        tagline: 'Automated software testing platform for developers and QA engineers.',
        responsibility: 'Frontend engineering from the platform’s early foundations.',
        contributions: [
          {
            label: 'Appetize.io mobile testing',
            detail:
              'Independently owned the frontend integration of Appetize.io, a third-party mobile emulation platform: embedded the emulator and enabled users to upload Android and iOS builds, interact with virtual devices, execute tests and rerun them.',
          },
          {
            label: 'Test suites and scheduling',
            detail:
              'Implemented workflows for creating and managing test suites and scheduling their runs daily, weekly or at a set time.',
          },
          {
            label: 'Browser extension',
            detail:
              'Worked on the frontend integration of the Scandium browser extension, helping bring it into the wider platform and contributing to automated browser regression testing.',
          },
          {
            label: 'API testing',
            detail:
              'Contributed to the frontend implementation of API testing functionality during its development, before handing further implementation over to another engineer.',
          },
          {
            label: 'Platform foundations',
            detail:
              "Contributed to building Scandium from scratch, implementing the user interface with React, JavaScript and Material UI, and integrating Scandium's APIs into the frontend.",
          },
          {
            label: 'Website and launch',
            detail:
              'Maintained and optimized the Scandium website for responsiveness across devices and browsers, and played a key role in the product launch, which earned positive feedback and increased adoption.',
          },
        ],
      },
    ],
    highlights: [
      {
        label: 'Backend collaboration',
        detail: 'Work with the backend team to establish efficient data exchange between frontend and backend systems.',
      },
      {
        label: 'Agile delivery',
        detail:
          'Take part in sprint planning, stand-ups and retrospectives, along with code reviews, bug fixes and feature enhancements.',
      },
      { label: 'Product documentation', detail: 'Create documentation for Scandium, TestPod and Rova AI on GitBook.' },
      {
        label: 'User insight',
        detail: 'Assist in user research and feedback analysis to drive continuous product improvement.',
      },
    ],
  },
  {
    id: 'gads',
    company: 'Google Africa Developer Scholarship (GADS) 2021',
    position: 'Mobile Web Specialist (Internship)',
    start: 'Aug 2021',
    end: 'Jan 2022',
    kind: 'internship',
    summary:
      'Built and delivered multiple side projects with mentorship from industry experts, and collaborated with designers and backend developers on cohesive web applications, applying API integration and frontend debugging techniques.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Git', 'Bootstrap'],
  },
  {
    id: 'zuri',
    company: 'Zuri',
    position: 'Frontend Developer (Internship)',
    start: 'Apr 2021',
    end: 'Jun 2021',
    kind: 'internship',
    summary:
      'Worked with senior developers to build and enhance web applications, designed and developed web applications independently, and collaborated on cross-functional engineering projects.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
]

export const education: string[] = [
  'Higher National Diploma in Civil Engineering',
  'Modern React & Redux — course by Stephen Grider',
  'The Complete JavaScript Course — course by Jonas Schmedtmann',
]
