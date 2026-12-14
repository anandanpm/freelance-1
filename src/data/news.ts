import type { NewsItem } from '@/types'
import { images } from './images'

export const news: NewsItem[] = [
  {
    id: 'metro-phase2-award',
    title: 'Veridian Awarded Design Consultancy for Metro Phase II Expansion',
    date: '2025-09-12',
    category: 'Project Award',
    excerpt:
      'Veridian has been appointed lead design consultant for a new 31 km metro expansion, extending connectivity to the eastern suburbs.',
    image: images.teamHighFiveSuccess,
  },
  {
    id: 'sustainability-report',
    title: 'Veridian Publishes 2025 Sustainability & Climate Resilience Report',
    date: '2025-07-03',
    category: 'Sustainability',
    excerpt:
      'Our latest sustainability report highlights a 22% reduction in embodied carbon across active project designs over the past two years.',
    image: images.transmissionTowersSunset,
  },
  {
    id: 'africa-office-launch',
    title: 'New Regional Office Opens in Nairobi to Support East Africa Growth',
    date: '2025-05-20',
    category: 'Company News',
    excerpt:
      'The new Nairobi office will anchor Veridian’s growing portfolio of port, rail and urban infrastructure projects across East Africa.',
    image: images.portContainerTerminal,
  },
  {
    id: 'bridge-completion',
    title: 'Coastal Expressway Cable-Stayed Bridge Opens to Traffic',
    date: '2025-03-08',
    category: 'Project Milestone',
    excerpt:
      'The 3.4 km cable-stayed river crossing has opened ahead of schedule, cutting regional travel time by over 40 minutes.',
    image: images.aerialHighwayInterchange,
  },
  {
    id: 'graduate-programme',
    title: 'Veridian Launches Global Graduate Engineer Programme',
    date: '2025-01-15',
    category: 'Careers',
    excerpt:
      'A new two-year rotational programme will bring 120 graduate engineers into live rail, highway and energy projects worldwide.',
    image: images.teamStickyNotes,
  },
  {
    id: 'industry-award',
    title: 'Veridian Recognised with Infrastructure Excellence Award',
    date: '2024-11-22',
    category: 'Recognition',
    excerpt:
      'Our Capital Metro Corridor project received top honours for engineering innovation and community impact.',
    image: images.handshake,
  },
]
