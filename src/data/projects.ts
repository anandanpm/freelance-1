import type { Project } from '@/types'
import { images } from './images'

export const projects: Project[] = [
  {
    id: 'kottayam-thrissur-track-bridge-works',
    title: 'Kottayam–Thrissur Track Renovation & Bridge Approach Works',
    sector: 'Track Renovation & Bridge Approach Sleepers',
    location: 'Kottayam to Thrissur, Kerala (Southern Railway)',
    year: '2026',
    summary: 'Our first project — track renovation and bridge approach sleeper works along the Kottayam–Thrissur section, currently 80% complete.',
    description:
      'Apex Infra & Co.’s first project: track renovation and bridge approach sleeper works along the Kottayam–Thrissur section of Southern Railway. Work is ongoing and currently 80% complete.',
    image: images.railTrackConstruction,
    stats: [
      { label: 'Status', value: 'Ongoing' },
      { label: 'Completion', value: '80%' },
      { label: 'Scope', value: 'Track & Bridge Works' },
    ],
    featured: true,
    workItems: [
      { no: 1, work: 'CTR(S) – Complete Track Renewal (sleepers and rails)', quantity: '1.485 km' },
      { no: 2, work: 'TRR(S) – Through Rail Renewal (52 kg rails)', quantity: '1.554 km' },
      { no: 3, work: 'Casual renewal of PSC sleepers during TRR(S)', quantity: '0.155 km' },
      { no: 4, work: 'TSR(S) – Through Sleeper Renewal', quantity: '0.710 km' },
      { no: 5, work: 'TRR(P) – Through Rail Renewal (points/other specified track section)', quantity: '1.064 km' },
      { no: 6, work: 'Casual renewal of PSC sleepers during TRR(P)', quantity: '0.053 km' },
      { no: 7, work: 'Through turnout renewal (TWS + WCMSC), 1 in 12', quantity: '4 sets' },
      { no: 8, work: 'Through turnout renewal (TWS + CMSC), 1 in 16', quantity: '2 sets' },
      { no: 9, work: 'Renewal of ordinary sleepers at bridges and bridge approaches, including guard rails', quantity: 'As scheduled' },
      { no: 10, work: 'Increasing Sleeper Density (ISD)', quantity: '1.835 km' },
      { no: 11, work: "Welding work using contractor's welder", quantity: 'For SW-V to SW-VIII' },
      { no: 12, work: "Welding work using Railway's welder", quantity: 'For SW-I to SW-IV' },
    ],
  },
]
