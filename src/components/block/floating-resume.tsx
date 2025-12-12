'use client'

import { motion } from 'framer-motion'

export function FloatingResume() {
  return (
    <motion.div
      initial={{ y: 150, opacity: 0, scale: 0.9 }}
      animate={{
        y: 0,
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 1.5,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.8,
      }}
      className="relative w-full max-w-2xl px-4"
    >
      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative"
      >
        <div className="relative bg-background/95 backdrop-blur-xl border border-border/50 rounded-xl shadow-2xl overflow-hidden aspect-[8.5/11] max-h-[650px]">
          {/* Resume Header */}
          <div className="h-14 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent w-full border-b border-border/30" />

          {/* Resume Content */}
          <div className="p-8 space-y-6 h-full overflow-hidden">
            {/* Profile Section */}
            <div className="flex gap-5 items-center">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-muted to-muted-foreground/30 flex-shrink-0 border-2 border-border/50" />
              <div className="space-y-2.5 flex-1">
                <div className="h-5 w-56 bg-foreground/15 rounded-md" />
                <div className="h-4 w-40 bg-foreground/8 rounded-md" />
              </div>
            </div>

            {/* Summary Section */}
            <div className="space-y-2.5 pt-1">
              <div className="h-3 w-full bg-foreground/8 rounded" />
              <div className="h-3 w-[95%] bg-foreground/8 rounded" />
              <div className="h-3 w-[85%] bg-foreground/8 rounded" />
            </div>

            {/* Experience Section */}
            <div className="space-y-3 pt-2">
              <div className="h-5 w-40 bg-primary/15 rounded-md" />
              <div className="space-y-2">
                <div className="h-3 w-full bg-foreground/8 rounded" />
                <div className="h-3 w-full bg-foreground/8 rounded" />
                <div className="h-3 w-[80%] bg-foreground/8 rounded" />
              </div>
            </div>

            {/* Skills Section */}
            <div className="space-y-3 pt-2">
              <div className="h-5 w-32 bg-primary/15 rounded-md" />
              <div className="flex flex-wrap gap-2.5">
                {[75, 90, 70, 85, 80, 75].map((width, i) => (
                  <div
                    key={i}
                    className="h-8 bg-foreground/8 rounded-full"
                    style={{ width: `${width}px` }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ATS Score Badge */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 1.5,
              type: 'spring',
              stiffness: 300,
              damping: 20,
            }}
            className="absolute top-8 right-8 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-xl backdrop-blur-sm border border-green-400/50"
          >
            ATS Score: 98
          </motion.div>
        </div>

        {/* Glow Effect */}
        <div className="absolute -inset-6 bg-primary/10 rounded-xl blur-3xl opacity-40 -z-10" />
      </motion.div>
    </motion.div>
  )
}
