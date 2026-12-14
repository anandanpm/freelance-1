import type { Project } from '@/types'
import { images } from './images'

export const projects: Project[] = [
  {
    id: 'metro-corridor-expansion',
    title: 'Capital Metro Corridor Expansion',
    sector: 'Rail & Metro',
    location: 'New Delhi, India',
    year: '2023',
    summary: 'Design and PMC services for a 42 km elevated metro corridor serving 1.2 million daily commuters.',
    description:
      'Veridian served as lead design consultant and project management consultant for a 42 km elevated metro extension, including 28 stations, depot facilities and systems integration, delivered on an accelerated 48-month schedule.',
    image: images.constructionSiteAerial,
    stats: [
      { label: 'Corridor Length', value: '42 km' },
      { label: 'Stations', value: '28' },
      { label: 'Daily Ridership', value: '1.2M' },
    ],
    featured: true,
  },
  {
    id: 'coastal-expressway',
    title: 'Coastal Expressway Bridge Package',
    sector: 'Highways & Bridges',
    location: 'Visakhapatnam, India',
    year: '2022',
    summary: 'Structural design and construction supervision for a 6-lane, 3.4 km cable-stayed river crossing.',
    description:
      'Our structural engineering division led the design and construction supervision of a landmark cable-stayed bridge forming part of a coastal expressway, engineered to withstand high cyclonic wind loads.',
    image: images.aerialHighwayInterchange,
    stats: [
      { label: 'Bridge Length', value: '3.4 km' },
      { label: 'Lanes', value: '6' },
      { label: 'Design Life', value: '100 yrs' },
    ],
    featured: true,
  },
  {
    id: 'east-africa-port',
    title: 'East Africa Port Modernisation',
    sector: 'Ports & Marine',
    location: 'Mombasa, Kenya',
    year: '2021',
    summary: 'Master planning and marine structure design to triple container handling capacity.',
    description:
      'A comprehensive port modernisation programme covering new container berths, yard automation planning and channel deepening studies, tripling annual throughput capacity.',
    image: images.portContainerTerminal,
    stats: [
      { label: 'New Berths', value: '4' },
      { label: 'Capacity Increase', value: '3x' },
      { label: 'Channel Depth', value: '16 m' },
    ],
    featured: true,
  },
  {
    id: 'smart-city-utilities',
    title: 'Integrated Smart City Utilities Programme',
    sector: 'Urban Infrastructure',
    location: 'Pune, India',
    year: '2023',
    summary: 'Utility corridor planning, water management and smart mobility integration for a satellite township.',
    description:
      'Veridian delivered integrated infrastructure planning for a 14 sq km satellite township, combining smart utility corridors, decentralised water treatment and multimodal mobility networks.',
    image: images.modernCurvedArchitecture,
    stats: [
      { label: 'Planning Area', value: '14 km²' },
      { label: 'Households Served', value: '85,000' },
      { label: 'Green Cover', value: '32%' },
    ],
  },
  {
    id: 'transmission-corridor',
    title: 'Renewable Transmission Corridor',
    sector: 'Power & Energy',
    location: 'Rajasthan, India',
    year: '2022',
    summary: '765kV transmission corridor evacuating 4.5 GW of solar and wind generation capacity.',
    description:
      'Design and project supervision of a high-capacity transmission corridor connecting renewable energy parks to the national grid, enabling large-scale clean energy evacuation.',
    image: images.transmissionTowersSunset,
    stats: [
      { label: 'Capacity', value: '4.5 GW' },
      { label: 'Line Length', value: '610 km' },
      { label: 'Towers', value: '1,240' },
    ],
  },
  {
    id: 'highspeed-feasibility',
    title: 'High-Speed Rail Feasibility Study',
    sector: 'Rail & Metro',
    location: 'Southeast Asia (Regional)',
    year: '2024',
    summary: 'Regional feasibility and alignment study for a proposed 380 km/h high-speed rail link.',
    description:
      'A multi-year feasibility and preliminary engineering study assessing alignment options, ridership demand, and financing structures for a new regional high-speed rail link.',
    image: images.railFreightTrain,
    stats: [
      { label: 'Corridor Studied', value: '510 km' },
      { label: 'Design Speed', value: '380 km/h' },
      { label: 'Stations Assessed', value: '9' },
    ],
  },
]
