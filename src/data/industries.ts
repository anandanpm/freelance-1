import type { Industry } from '@/types'
import { images } from './images'

export const industries: Industry[] = [
  {
    id: 'railways',
    title: 'Railways & Metro',
    summary: 'Conventional and high-speed rail, urban metro and signalling systems.',
    image: images.railFreightTrain,
    icon: 'TrainFront',
    points: ['Network planning & feasibility', 'Rolling stock & systems', 'Signalling & electrification'],
  },
  {
    id: 'roads',
    title: 'Roads & Highways',
    summary: 'Expressways, bridges, tunnels and national highway corridors.',
    image: images.aerialHighwayInterchange,
    icon: 'Milestone',
    points: ['Alignment & geotechnical studies', 'Bridge & tunnel engineering', 'Tolling & ITS systems'],
  },
  {
    id: 'ports',
    title: 'Ports & Shipping',
    summary: 'Port terminals, marine structures and inland waterways.',
    image: images.portContainerTerminal,
    icon: 'Anchor',
    points: ['Master planning', 'Marine structural design', 'Logistics & terminal operations'],
  },
  {
    id: 'aviation',
    title: 'Airports & Aviation',
    summary: 'Terminal design, airside infrastructure and capacity planning.',
    image: images.privateJetAirport,
    icon: 'Plane',
    points: ['Terminal & airside planning', 'Capacity modelling', 'Ground support infrastructure'],
  },
  {
    id: 'urban-dev',
    title: 'Urban Development',
    summary: 'Smart cities, public realm and integrated municipal infrastructure.',
    image: images.lookingUpSkyscrapers,
    icon: 'Building2',
    points: ['Smart city master plans', 'Water & sanitation systems', 'Urban mobility integration'],
  },
  {
    id: 'energy',
    title: 'Power & Renewable Energy',
    summary: 'Transmission, substations and renewable energy infrastructure.',
    image: images.powerLineWorker,
    icon: 'Zap',
    points: ['Transmission corridor design', 'Substation engineering', 'Renewable grid integration'],
  },
]
