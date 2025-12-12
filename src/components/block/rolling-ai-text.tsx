'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function RollingAiText() {
  const icons = Array.from({ length: 5 }, (_, i) => i)

  return (
    <div className="relative flex items-center justify-center py-6 overflow-hidden">
      <div className="flex items-center gap-4">
        {icons.map((index) => (
          <motion.div
            key={index}
            className="relative"
            initial={{
              rotateX: -90,
              opacity: 0,
              y: 40,
              transformOrigin: 'bottom',
            }}
            animate={{
              rotateX: 0,
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.4 + index * 0.12,
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{
              transformStyle: 'preserve-3d',
            }}
          >
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
                delay: index * 0.2,
              }}
            >
              <Sparkles className="h-8 w-8 md:h-10 md:w-10 text-primary drop-shadow-2xl filter" />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
