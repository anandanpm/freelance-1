import Hero from '@/components/home/Hero'
import Intro from '@/components/home/Intro'
import ServicesGrid from '@/components/home/ServicesGrid'
import StatsSection from '@/components/home/StatsSection'
import ProjectsShowcase from '@/components/home/ProjectsShowcase'
import IndustriesGrid from '@/components/home/IndustriesGrid'
import Testimonials from '@/components/home/Testimonials'
import NewsSection from '@/components/home/NewsSection'
import CTASection from '@/components/home/CTASection'

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesGrid />
      <StatsSection />
      <ProjectsShowcase />
      <IndustriesGrid />
      <Testimonials />
      <NewsSection />
      <CTASection />
    </>
  )
}
