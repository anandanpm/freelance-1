import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import { images } from '@/data/images'
import { staggerContainer, fadeUp } from '@/lib/motion'

const heroClips = [
  { src: '/videos/hero-track.mp4', type: 'video/mp4' },
  { src: '/videos/vande-bharat.webm', type: 'video/webm' },
]

// Vande Bharat clip: plays faster before the train enters frame, then drops to
// normal speed once it starts moving. Adjust TRAIN_START_SECONDS if the cut
// point looks off when watched in the browser.
const TRAIN_START_SECONDS = 9.5
const INTRO_PLAYBACK_RATE = 1.6

// Opening drone clip (no train in it): played faster end-to-end.
const OPENING_CLIP_PLAYBACK_RATE = 1.5

export default function Hero() {
  const [clipIndex, setClipIndex] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const isVandeBharatClip = heroClips[clipIndex].src.includes('vande-bharat')

  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (!video || !isVandeBharatClip) return
    const targetRate = video.currentTime < TRAIN_START_SECONDS ? INTRO_PLAYBACK_RATE : 1
    if (video.playbackRate !== targetRate) video.playbackRate = targetRate
  }

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-navy-950">
      <motion.div
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <video
          ref={videoRef}
          key={heroClips[clipIndex].src}
          autoPlay
          muted
          playsInline
          poster={images.railTrackAerial}
          onEnded={() => setClipIndex((i) => (i + 1) % heroClips.length)}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={(e) => {
            e.currentTarget.playbackRate = isVandeBharatClip ? INTRO_PLAYBACK_RATE : OPENING_CLIP_PLAYBACK_RATE
          }}
          className="h-full w-full object-cover"
        >
          <source src={heroClips[clipIndex].src} type={heroClips[clipIndex].type} />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/75 to-navy-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/40 to-transparent" />
        <p className="absolute bottom-2 right-3 z-10 text-[10px] text-white/35">
          Vande Bharat Express footage: Saiphani02 / Wikimedia Commons, CC BY-SA 4.0
        </p>
      </motion.div>

      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />

      <Container className="relative pt-32 pb-24">
        <motion.div
          variants={staggerContainer(0.14, 0.2)}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-400"
          >
            Bridges &middot; Track Renovation &middot; New Track &amp; Platforms
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-8 text-balance text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Engineering Strength Into <span className="text-gold-400">Every Mile of Track</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-7 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">
            <span className="font-display font-bold tracking-wide text-gold-400">Apex Infra &amp; Co.</span>
            {` specializes in railway infrastructure works, including bridge approach sleeper works, track renovation, brush cutting, and new track and platform construction for Indian Railways.`}
          </motion.p>

          <motion.p variants={fadeUp} className="mt-4 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">
            {`We deliver execution-ready railway infrastructure solutions, backed by a team of experienced professionals with hands-on expertise in track engineering, railway systems, and operations across India's rail network.`}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <Button to="/projects">Explore Our Projects</Button>
            <Button to="/about" variant="outline-light">
              About Apex
            </Button>
          </motion.div>
        </motion.div>
      </Container>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 sm:flex"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">Scroll</span>
        <ArrowDown className="size-4" />
      </motion.div>
    </section>
  )
}
