'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

type RollingTextProps = {
  texts: string[]
  interval?: number
}

export function RollingText({ texts, interval = 3000 }: RollingTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % texts.length)
        setTimeout(() => {
          setIsTransitioning(false)
        }, 50)
      }, 400)
    }, interval)

    return () => clearInterval(timer)
  }, [texts.length, interval])

  // Calculate max width needed for all texts
  const maxWidth = Math.max(...texts.map((text) => text.length))
  const currentText = texts[currentIndex]
  const words = currentText.split(' ')

  return (
    <div
      className="relative inline-block text-center w-full sm:w-auto"
      style={{
        minWidth: `max(${maxWidth * 0.6}ch, 10ch)`,
        minHeight: '1.2em',
        maxWidth: '100%',
        perspective: '1200px',
        overflow: 'visible',
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1 }}
          className="inline-flex items-baseline gap-2 flex-wrap justify-center"
          style={{ willChange: 'transform' }}
        >
          {words.map((word, wordIndex) => (
            <motion.span
              key={`${currentIndex}-${wordIndex}`}
              initial={{
                rotateX: 90,
                opacity: 0,
                y: 40,
              }}
              animate={{
                rotateX: 0,
                opacity: 1,
                y: 0,
              }}
              exit={{
                rotateX: -90,
                opacity: 0,
                y: -40,
              }}
              transition={{
                duration: 0.7,
                delay: wordIndex * 0.12,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              style={{
                transformStyle: 'preserve-3d',
                transformOrigin: 'center bottom',
                backfaceVisibility: 'hidden',
                display: 'inline-block',
                willChange: 'transform, opacity',
              }}
              className="font-bold bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent whitespace-nowrap"
            >
              {word}
            </motion.span>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
