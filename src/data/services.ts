import type { Service } from '@/types'
import { images } from './images'

export const services: Service[] = [
  {
    id: 'rail-transit',
    title: 'Rail & Metro Transit',
    summary: 'Planning, design and project management for railway and urban metro networks.',
    description:
      'We provide end-to-end consultancy for conventional rail, high-speed corridors and urban metro systems — covering alignment studies, rolling stock, signalling, electrification and station design.',
    image: images.railFreightTrain,
    icon: 'TrainFront',
  },
  {
    id: 'highways-bridges',
    title: 'Highways & Bridges',
    summary: 'Expressway corridors, bridges and structural engineering at national scale.',
    description:
      'From greenfield expressway alignment to complex river-crossing bridges, our structural and transportation engineers deliver safe, durable and cost-optimised road infrastructure.',
    image: images.aerialHighwayInterchange,
    icon: 'Milestone',
  },
  {
    id: 'ports-marine',
    title: 'Ports & Marine Infrastructure',
    summary: 'Port master planning, marine structures and logistics infrastructure.',
    description:
      'We design and supervise port terminals, jetties, breakwaters and inland waterway systems that keep trade moving efficiently and safely.',
    image: images.portContainerTerminal,
    icon: 'Anchor',
  },
  {
    id: 'urban-infrastructure',
    title: 'Urban Infrastructure',
    summary: 'Smart city planning, utilities and integrated urban mobility systems.',
    description:
      'Our urban planners and infrastructure engineers design integrated mobility, water, and public realm systems that make cities more liveable and resilient.',
    image: images.citySkylineDusk,
    icon: 'Building2',
  },
  {
    id: 'power-energy',
    title: 'Power & Energy',
    summary: 'Transmission networks, renewable integration and energy infrastructure.',
    description:
      'We support utilities and governments in planning and executing transmission corridors, substations and renewable energy integration programmes.',
    image: images.transmissionTowersSunset,
    icon: 'Zap',
  },
  {
    id: 'project-management',
    title: 'Project Management Consultancy',
    summary: 'Independent PMC services ensuring schedule, cost and quality control.',
    description:
      'Our project management teams provide owner’s engineer and PMC services — contract administration, quality assurance and schedule control for complex capital programmes.',
    image: images.officeTownHall,
    icon: 'ClipboardCheck',
  },
]
