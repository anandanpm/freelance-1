export interface NavChild {
  label: string
  to: string
  description?: string
}

export interface NavItem {
  label: string
  to: string
  children?: NavChild[]
}

export interface Service {
  id: string
  title: string
  summary: string
  description: string
  image: string
  icon: string
}

export interface Project {
  id: string
  title: string
  sector: string
  location: string
  year: string
  summary: string
  description: string
  image: string
  stats: { label: string; value: string }[]
  featured?: boolean
}

export interface Industry {
  id: string
  title: string
  summary: string
  image: string
  icon: string
  points: string[]
}

export interface NewsItem {
  id: string
  title: string
  date: string
  category: string
  excerpt: string
  image: string
}

export interface Stat {
  label: string
  value: number
  suffix?: string
}

export interface JobOpening {
  id: string
  title: string
  department: string
  location: string
  type: string
  experience: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  image: string
  bio: string
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
}

export interface ValueItem {
  title: string
  description: string
  icon: string
}

export interface OfficeLocation {
  id: string
  city: string
  country: string
  address: string
  phone: string
  email: string
  type: 'headquarters' | 'regional' | 'international'
}
