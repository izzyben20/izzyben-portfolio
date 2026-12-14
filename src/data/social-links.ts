import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/icons'
import type { SocialLink } from '../types/content'
import { profile } from './profile'

export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'izzyben20',
    href: 'https://github.com/izzyben20',
    icon: GitHubIcon,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'isaac-oyedele',
    href: 'https://www.linkedin.com/in/isaac-oyedele',
    icon: LinkedInIcon,
  },
  {
    id: 'email',
    label: 'Email',
    handle: profile.email,
    href: `mailto:${profile.email}`,
    icon: MailIcon,
  },
]
