export const site = {
  name: 'Beyond The Basics',
  author: 'Om Jhamvar',
  url: 'https://beyondthebasics.me',
  blogUrl: 'https://blog.beyondthebasics.me',
  writingUrl: 'https://blog.beyondthebasics.me/category/building',
  email: 'omjhamvar29@gmail.com',
  tagline: 'AI systems that have to be right.',
  description:
    'Om Jhamvar — AI engineering intern at AgentOS. EconOS, French Coach, and causal work on GST and UPI. IBDP in Mumbai; U.S. citizen.',
  ogImage: '/og/default.png',
  formspreeId: 'xzdajdnn',
  location: 'Mumbai, India',
  timezone: 'Asia/Kolkata',
  grade: '11th grade',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/RXcodeWalker',
      kind: 'profile' as const,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/om-jhamvar',
      kind: 'profile' as const,
    },
  ],
  nav: [
    { label: 'Projects', href: '/projects', external: false },
    { label: 'Research', href: '/research', external: false },
    { label: 'Achievements', href: '/achievements', external: false },
    { label: 'About', href: '/about', external: false },
    { label: 'CV', href: '/cv', external: false },
    { label: 'Contact', href: '/contact', external: false },
  ],
  secondaryNav: [
    { label: 'Writing', href: 'https://blog.beyondthebasics.me/category/building', external: true },
  ],
} as const;

export type SiteConfig = typeof site;
