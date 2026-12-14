import type { Stat } from '@/types'
import { services } from './services'

export const stats: Stat[] = [
  { label: 'Founded', value: 2026 },
  { label: 'Services Offered', value: services.length },
]
