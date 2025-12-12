'use client'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import VantaBackground from '@/components/VantaBackground'

export default function Home() {
  return (
    <VantaBackground>
      <Navbar />
      <Hero />
    </VantaBackground>
  )
}
