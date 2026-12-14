import type { TeamMember, Testimonial, OfficeLocation } from '@/types'
import { images } from './images'

export const leadership: TeamMember[] = [
  {
    id: 'cmd',
    name: 'Arvind Kashyap',
    role: 'Chairman & Managing Director',
    image: images.portraitManSenior,
    bio: 'Over 30 years leading large-scale infrastructure delivery across Asia and Africa.',
  },
  {
    id: 'director-projects',
    name: 'Meera Nair',
    role: 'Director, Projects',
    image: images.portraitWomanBlazer,
    bio: 'Leads Veridian’s global project delivery organisation across all sectors.',
  },
  {
    id: 'director-engineering',
    name: 'Rajiv Sehgal',
    role: 'Director, Engineering',
    image: images.portraitManGlasses,
    bio: 'Oversees technical standards, design quality and engineering innovation.',
  },
  {
    id: 'director-finance',
    name: 'Priya Varghese',
    role: 'Director, Finance & Strategy',
    image: images.portraitWomanStudio,
    bio: 'Responsible for corporate strategy, financial planning and investor relations.',
  },
]

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Veridian’s technical depth and schedule discipline were instrumental in delivering our metro expansion ahead of time.',
    name: 'Transit Authority Programme Director',
    role: 'Capital Metro Corridor Expansion',
  },
  {
    id: 't2',
    quote:
      'Their marine engineering team brought world-class expertise that transformed our port’s long-term capacity outlook.',
    name: 'Port Authority Chief Engineer',
    role: 'East Africa Port Modernisation',
  },
  {
    id: 't3',
    quote:
      'A true engineering partner — responsive, rigorous, and deeply invested in getting the details right.',
    name: 'State Highways Secretary',
    role: 'Coastal Expressway Bridge Package',
  },
]

export const offices: OfficeLocation[] = [
  {
    id: 'hq-delhi',
    city: 'New Delhi',
    country: 'India',
    address: 'Veridian Tower, Plot 7, Infra District, New Delhi 110001',
    phone: '+91 11 4567 8900',
    email: 'delhi@veridianinfra.example',
    type: 'headquarters',
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    country: 'India',
    address: '14th Floor, Marine Business Park, Mumbai 400001',
    phone: '+91 22 4567 1200',
    email: 'mumbai@veridianinfra.example',
    type: 'regional',
  },
  {
    id: 'nairobi',
    city: 'Nairobi',
    country: 'Kenya',
    address: 'Westlands Corporate Centre, Nairobi 00100',
    phone: '+254 20 123 4567',
    email: 'nairobi@veridianinfra.example',
    type: 'international',
  },
  {
    id: 'dubai',
    city: 'Dubai',
    country: 'UAE',
    address: 'Business Bay Tower, Dubai',
    phone: '+971 4 123 4567',
    email: 'dubai@veridianinfra.example',
    type: 'international',
  },
]
