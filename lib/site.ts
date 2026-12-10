// Single source of truth for contact details and profile links used across the site.
// To change the résumé, replace public/Atharva_Naik_Resume.pdf (or point RESUME_URL elsewhere).

export const SITE_URL = 'https://atharvanaik.me'

export const site = {
  name: 'Atharva Naik',
  role: 'Backend & AI Engineer',
  location: 'Pune, India',
  email: 'atharvan.coder@gmail.com',
  resumeUrl: '/Atharva_Naik_Resume.pdf',
  links: {
    github: 'https://github.com/Atharva0506',
    linkedin: 'https://www.linkedin.com/in/atharva0506/',
    x: 'https://x.com/Atharva_0506',
    googleDev: 'https://g.dev/Atharva0506'
  },
  gsoc: {
    projectUrl:
      'https://summerofcode.withgoogle.com/programs/2026/projects/anb01dN5',
    reportUrl: 'https://github.com/Atharva0506/Atharva0506/tree/main/GSoC-2026',
    postSlug: 'gsoc-2026-aossie-chainvoice'
  }
} as const

export const mailto = `mailto:${site.email}`
