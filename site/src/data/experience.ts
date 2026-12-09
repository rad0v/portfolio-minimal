export type Role = {
  role: string
  company: string
  location?: string
  start: string
  end: string // 'Present' for a current role
  current?: boolean
  summary: string
  highlights: string[]
  tech?: string[]
}

// Newest first.
export const EXPERIENCE: Role[] = [
  {
    role: 'Red Team Intern',
    company: 'National Informatics Centre (NIC)',
    location: 'New Delhi, India',
    start: 'Jun 2026',
    end: 'Aug 2026',
    summary: 'Second summer on the red team, building tooling to support security testing across government web applications.',
    highlights: [
      'Developed Python utilities and internal automation tools to support security testing and vulnerability discovery across 20+ government web applications.',
      'Built and improved automated workflows for identifying and validating web application vulnerabilities.',
    ],
    tech: ['Python', 'Security automation'],
  },
  {
    role: 'Red Team Intern',
    company: 'National Informatics Centre (NIC)',
    location: 'New Delhi, India',
    start: 'Jun 2025',
    end: 'Aug 2025',
    summary: 'First internship with the NIC red team, working alongside scientists on penetration-testing automation.',
    highlights: [
      'Collaborated with scientists on penetration-testing automation projects and supported security assessment workflows.',
      'Monitored security dashboards and prepared findings for reporting to CERT-In.',
    ],
  },
  {
    role: 'Senior Council Member',
    company: 'Hash Define',
    start: 'Oct 2023',
    end: 'Present',
    current: true,
    summary: 'A student technical society, where I help run events and teach.',
    highlights: [
      'Coordinated technical workshops and student events.',
      'Delivered sessions on cybersecurity and networking concepts.',
    ],
  },
]
