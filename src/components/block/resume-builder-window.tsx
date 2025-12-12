'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { FileText, CheckCircle2, Zap, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ResumeBuilderWindow() {
  const [dateString, setDateString] = useState('')

  useEffect(() => {
    const now = new Date()
    setDateString(
      now.toLocaleString('en-US', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    )
  }, [])
  return (
    <div className="relative bg-background/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl overflow-hidden">
      {/* macOS Window Controls */}
      <div className="absolute top-4 left-4 flex gap-2 z-30">
        <div className="w-3 h-3 rounded-full bg-red-500/80" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <div className="w-3 h-3 rounded-full bg-green-500/80" />
      </div>

      {/* System Status Bar */}
      <div className="absolute top-4 right-4 flex items-center gap-3 text-xs text-foreground/60 z-30">
        <div className="flex items-center gap-1">
          <div className="w-1 h-1 rounded-full bg-foreground/40" />
          <div className="w-1 h-1 rounded-full bg-foreground/40" />
          <div className="w-1 h-1 rounded-full bg-foreground/40" />
        </div>
        <span>{dateString || 'Loading...'}</span>
      </div>

      {/* App Controls */}
      <div className="absolute top-12 right-4 flex items-center gap-3 z-30">
        <div className="w-8 h-8 rounded-full bg-foreground/10 flex items-center justify-center cursor-pointer hover:bg-foreground/20 transition-colors">
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <div className="w-8 h-8 rounded-full bg-foreground/10 flex items-center justify-center cursor-pointer hover:bg-foreground/20 transition-colors">
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        </div>
        <div className="w-8 h-8 rounded-full bg-foreground/10 flex items-center justify-center cursor-pointer hover:bg-foreground/20 transition-colors">
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>
        <div className="w-8 h-8 rounded-full bg-foreground/10 flex items-center justify-center cursor-pointer hover:bg-foreground/20 transition-colors">
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </div>
      </div>

      {/* Content Area */}
      <div className="pt-20 pb-8 px-8">
        {/* AI Prompt */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mb-6"
        >
          <div className="bg-primary/10 border border-primary/20 rounded-xl px-4 py-3 inline-block">
            <p className="text-sm text-foreground">
              "Create a professional resume optimized for Software Engineer
              roles at tech companies."
            </p>
          </div>
        </motion.div>

        {/* AI Response */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mb-4"
        >
          <p className="text-sm text-foreground/60 mb-4">
            Done! Here's what I created:
          </p>
        </motion.div>

        {/* Generated Resume Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mb-6"
        >
          <Card className="bg-muted/50 border border-border/50 p-6">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Generated Resume</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span className="text-sm text-foreground/80">
                  ATS-optimized format and structure
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span className="text-sm text-foreground/80">
                  Relevant keywords for Software Engineer roles
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span className="text-sm text-foreground/80">
                  Professional summary and experience sections
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span className="text-sm text-foreground/80">
                  Skills section matched to job requirements
                </span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* ATS Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="h-5 w-5 text-green-500" />
              <h3 className="text-lg font-semibold">ATS Score: 98</h3>
            </div>
            <p className="text-sm text-foreground/70 mb-4">
              Your resume is optimized for Applicant Tracking Systems. Here are
              the recipients:
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                'john.doe@company.com',
                'jane.smith@tech.com',
                'recruiter@startup.io',
              ].map((email, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-background/50 border border-border/50 rounded-full px-3 py-1.5 text-sm"
                >
                  <span className="text-foreground/80">{email}</span>
                  <button className="hover:bg-foreground/10 rounded-full p-0.5 transition-colors">
                    <X className="h-3 w-3 text-foreground/60" />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
