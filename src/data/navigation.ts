import type { NavItem } from '@/types'

export const navigation: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'Who We Are', to: '/about', description: 'Our history, mission and leadership' },
      { label: 'Careers', to: '/careers', description: 'Build your career with Veridian' },
    ],
  },
  {
    label: 'Services',
    to: '/services',
    children: [
      { label: 'All Services', to: '/services', description: 'Full consultancy service portfolio' },
      { label: 'Industries We Serve', to: '/industries', description: 'Sectors we bring expertise to' },
    ],
  },
  { label: 'Projects', to: '/projects' },
  { label: 'Industries', to: '/industries' },
  { label: 'News & Updates', to: '/news' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]
