import Hero from '@/components/home/Hero'
import Intro from '@/components/home/Intro'
import ServicesGrid from '@/components/home/ServicesGrid'
import StatsSection from '@/components/home/StatsSection'
import ProjectsShowcase from '@/components/home/ProjectsShowcase'
import IndustriesGrid from '@/components/home/IndustriesGrid'
import Seo from '@/components/shared/Seo'

export default function Home() {
  return (
    <>
      <Seo
        title="Engineering Strength Into Every Mile of Track"
        description="Apex Infra & Co. is a railway infrastructure contractor delivering bridge approach sleepers, track renovation, Permanent Way maintenance and new track & platform construction for Indian Railways."
        path="/"
      />
      <Hero />
      <Intro />
      <ServicesGrid />
      <StatsSection />
      <ProjectsShowcase />
      <IndustriesGrid />
    </>
  )
}
