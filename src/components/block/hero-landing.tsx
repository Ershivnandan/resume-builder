'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, FileText, Zap, TrendingUp } from 'lucide-react'
import { VantaBackground } from './vanta-background'

export function HeroLanding() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  const features = [
    {
      icon: FileText,
      title: 'Professional Templates',
      description: 'Choose from dozens of ATS-friendly resume templates',
    },
    {
      icon: Zap,
      title: 'Instant ATS Score',
      description: 'Get real-time feedback on your resume ATS compatibility',
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Optimize your resume for better job opportunities',
    },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden">
      <VantaBackground />
      <div className="relative z-10 container mx-auto px-4 py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto text-center"
        >
          <motion.div variants={itemVariants}>
            <Badge className="mb-6 bg-primary text-primary-foreground">
              Build Your Perfect Resume
            </Badge>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent"
          >
            Create Resumes That
            <br />
            <span className="text-foreground">Get You Hired</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto"
          >
            Build professional resumes with our AI-powered builder. Check your
            ATS score instantly and optimize your resume for better job
            opportunities.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Start Building Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-2"
            >
              View Examples
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid md:grid-cols-3 gap-6 mt-20"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <Card className="p-6 bg-background/80 backdrop-blur-sm border-2 hover:border-primary transition-all">
                  <feature.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-20 p-8 bg-background/80 backdrop-blur-sm rounded-lg border-2 border-primary"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <CheckCircle2 className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">ATS Score Checker</h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our advanced ATS (Applicant Tracking System) score checker
              analyzes your resume and provides instant feedback on
              compatibility. Optimize keywords, formatting, and structure to
              pass through ATS filters and land more interviews.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
