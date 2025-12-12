'use client'

import { useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'

declare global {
  interface Window {
    VANTA: any
    THREE: any
  }
}

export default function VantaBackground({ children }: { children: React.ReactNode }) {
  const vantaRef = useRef<HTMLDivElement>(null)
  const effectRef = useRef<any>(null)
  const scriptsLoadedRef = useRef(false)
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted || !vantaRef.current) return

    const currentTheme = resolvedTheme || theme
    const isDark = currentTheme === 'dark'

    const loadScript = (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve()
          return
        }

        const script = document.createElement('script')
        script.src = src
        script.async = true
        script.onload = () => resolve()
        script.onerror = () => reject(new Error(`Failed to load script: ${src}`))
        document.head.appendChild(script)
      })
    }

    const initVanta = async () => {
      if (!vantaRef.current) return

      try {
        if (!scriptsLoadedRef.current) {
          if (!window.THREE) {
            await loadScript(
              'https://cdnjs.cloudflare.com/ajax/libs/three.js/r121/three.min.js'
            )
            await new Promise((resolve) => setTimeout(resolve, 100))
          }

          if (!window.VANTA) {
            await loadScript(
              'https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.halo.min.js'
            )
            await new Promise((resolve) => setTimeout(resolve, 100))
          }
          scriptsLoadedRef.current = true
        }

        if (window.VANTA && window.VANTA.HALO && vantaRef.current) {
          if (effectRef.current) {
            effectRef.current.destroy()
            effectRef.current = null
          }

          const config = isDark
            ? {
                el: vantaRef.current,
                THREE: window.THREE,
                mouseControls: true,
                touchControls: true,
                gyroControls: false,
                minHeight: 200.0,
                minWidth: 200.0,
                baseColor: 0x8b5cf6,
                backgroundColor: 0x000000,
                amplitudeFactor: 1.2,
                xOffset: 0.15,
                yOffset: 0.15,
                size: 1.5,
              }
            : {
                el: vantaRef.current,
                THREE: window.THREE,
                mouseControls: true,
                touchControls: true,
                gyroControls: false,
                minHeight: 200.0,
                minWidth: 200.0,
                baseColor: 0x6366f1,
                backgroundColor: 0xffffff,
                amplitudeFactor: 0.8,
                xOffset: 0.1,
                yOffset: 0.1,
                size: 1.2,
              }

          effectRef.current = window.VANTA.HALO(config)
        }
      } catch (error) {
        console.error('Failed to initialize Vanta:', error)
      }
    }

    initVanta()

    return () => {
      if (effectRef.current) {
        try {
          effectRef.current.destroy()
          effectRef.current = null
        } catch (e) {
          console.error('Error destroying Vanta effect:', e)
        }
      }
    }
  }, [mounted, theme, resolvedTheme])

  return (
    <div className="relative min-h-screen w-full">
      <div
        ref={vantaRef}
        className="fixed inset-0 z-0 w-full h-full"
        style={{
          backgroundColor: mounted
            ? resolvedTheme === 'dark' || theme === 'dark'
              ? '#000000'
              : '#ffffff'
            : '#000000',
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
