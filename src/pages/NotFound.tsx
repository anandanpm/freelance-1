import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Seo from '@/components/shared/Seo'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-white py-24">
      <Seo title="Page Not Found" description="The page you're looking for doesn't exist or has been moved." noindex />
      <Container className="flex flex-col items-center gap-6 text-center">
        <p className="font-display text-7xl font-bold text-navy-950/10">404</p>
        <h1 className="text-3xl font-bold text-navy-950">Page not found</h1>
        <p className="max-w-md text-navy-900/60">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button to="/">Back to Home</Button>
      </Container>
    </section>
  )
}
