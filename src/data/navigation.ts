import type { NavItem } from '@/types'

export const navigation: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  {
    label: 'Services',
    to: '/services',
    children: [
      { label: 'All Services', to: '/services', description: 'Our full railway works portfolio' },
      { label: 'Our Expertise', to: '/expertise', description: 'Specialised railway work areas' },
    ],
  },
  { label: 'Projects', to: '/projects' },
  { label: 'Our Expertise', to: '/expertise' },
  { label: 'Contact', to: '/contact' },
]
