import type { Industry } from '@/types'
import { images } from './images'

export const industries: Industry[] = [
  {
    id: 'bridge-approach-works',
    title: 'Bridge Approach Works',
    summary: 'Sleeper and transition engineering where ballasted track meets rigid bridge decks.',
    image: images.railwayBridgeTrack,
    icon: 'Milestone',
    points: ['Composite & PSC sleeper laying', 'Transition zone stabilisation', 'Load distribution engineering'],
  },
  {
    id: 'track-renewal',
    title: 'Track Renewal & Renovation',
    summary: 'Full-scale renewal of worn rail, sleepers and ballast on live railway lines.',
    image: images.railTrackConstruction,
    icon: 'TrainFront',
    points: ['Rail & sleeper replacement', 'Ballast screening & renewal', 'Track geometry correction'],
  },
  {
    id: 'new-line-construction',
    title: 'New Line Construction',
    summary: 'Greenfield track-laying from formation through to final linking.',
    image: images.railTrackAerial,
    icon: 'Building2',
    points: ['Formation & embankment works', 'Track linking & welding', 'Ballast & sleeper laying'],
  },
  {
    id: 'platform-construction',
    title: 'Platform Construction',
    summary: 'New and upgraded passenger platforms built to Indian Railways standards.',
    image: images.railwayPlatformConstruction,
    icon: 'Compass',
    points: ['New platform construction', 'Platform extension & upgrades', 'Passenger amenity works'],
  },
  {
    id: 'points-crossings',
    title: 'Points & Crossings',
    summary: 'Turnout and crossing works that keep junctions running safely.',
    image: images.railwaySleepersClose,
    icon: 'Layers',
    points: ['Turnout installation', 'Points & crossing renewal', 'Switch expansion joints'],
  },
  {
    id: 'track-maintenance',
    title: 'Track Maintenance & Inspection',
    summary: 'Ongoing patrolling, inspection and repair to keep track fit for traffic.',
    image: images.railwayWorkersTrack,
    icon: 'ClipboardCheck',
    points: ['Routine track patrolling', 'Safety & geometry inspections', 'Emergency repair works'],
  },
]
