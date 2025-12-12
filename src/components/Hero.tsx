'use client'

import { motion } from 'framer-motion'
import { ResumeBuilderWindow } from './block/resume-builder-window'
import { RollingText } from './block/rolling-text'

export default function Hero() {
  const rollingTexts = [
    'ATS Friendly',
    'Build with AI',
    'Get You Hired',
    'Actually Work',
    'Optimized',
  ]

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-20">
      {/* Hero Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center mb-16 z-20"
      >
        <h1 className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight px-2 sm:px-4">
          <span
            className="inline-block whitespace-nowrap text-center sm:text-left shrink-0"
            style={{
              backgroundImage: 'linear-gradient(135deg, #c0c0c0 0%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #c0c0c0 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 8px rgba(192, 192, 192, 0.8)) drop-shadow(0 0 16px rgba(192, 192, 192, 0.4))',
            }}
          >
            Resumes that
          </span>
          <RollingText texts={rollingTexts} interval={4000} />
        </h1>

      </motion.div>

      {/* Application Window Mockup */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-6xl z-20"
      >
        <ResumeBuilderWindow />
      </motion.div>
    </section>
  )
}
