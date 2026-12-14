import type { Service } from '@/types'
import { images } from './images'

export const services: Service[] = [
  {
    id: 'bridge-approach-sleepers',
    title: 'Bridge Approach Sleepers',
    summary: 'Specialised sleeper-laying and transition works at bridge approaches for safe, stable track continuity.',
    description:
      'We execute bridge approach sleeper works that manage the critical stiffness transition between ballasted track and rigid bridge decks — including composite and PSC sleeper laying, approach slab integration and load-distribution engineering to eliminate differential settlement and hanging sleepers.',
    image: images.railwayBridgeTrack,
    icon: 'Milestone',
  },
  {
    id: 'track-renovation',
    title: 'Track Renovation (Railway)',
    summary: 'Complete renewal of ageing railway track — rails, sleepers, ballast and fittings restored to current standards.',
    description:
      'Our track renovation teams carry out full-scale renewal of worn railway track, including rail and sleeper replacement, ballast screening and deep renewal, fastening upgrades and track geometry correction — restoring ride quality and extending asset life within tight traffic block windows.',
    image: images.railTrackConstruction,
    icon: 'TrainFront',
  },
  {
    id: 'brush-cutting',
    title: 'Brush Cutting (Railway)',
    summary: 'Vegetation and brush clearance along the track to keep the line clear and visible.',
    description:
      'We carry out scheduled brush cutting and vegetation clearance along railway tracks and embankments — clearing grass, shrubs and overgrowth that obstruct visibility, signal sighting and track access, keeping the right-of-way safe and compliant.',
    image: images.railwayBrushCutting,
    icon: 'Leaf',
  },
  {
    id: 'new-track-platform',
    title: 'New Track & Platform (Railway)',
    summary: 'Construction of new railway lines and passenger platforms, from formation to final commissioning.',
    description:
      'We deliver greenfield track-laying and new platform construction — earthwork and formation, ballast and sleeper laying, rail welding and fastening, plus platform civil works and passenger amenities — handed over ready for commissioning and traffic.',
    image: images.railwayPlatformConstruction,
    icon: 'Building2',
  },
  {
    id: 'pway-maintenance',
    title: 'Permanent Way (P-Way) Maintenance',
    summary: 'Routine and periodic maintenance of track infrastructure to sustain safety, geometry and ride quality.',
    description:
      'We carry out routine and periodic Permanent Way maintenance — track inspection, patrolling, packing and tamping, rail and sleeper spot renewals, fastening and fittings upkeep, ballast top-up and track geometry correction — keeping the line within safe operating tolerances between major renewals.',
    image: images.railwayWorkersTrack,
    icon: 'Wrench',
  },
]
