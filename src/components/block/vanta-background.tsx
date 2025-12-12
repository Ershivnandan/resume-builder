'use client'

import { useEffect, useRef, useState } from 'react'

declare global {
  interface Window {
    VANTA: any
    THREE: any
  }
}

type VantaBackgroundProps = {
  className?: string
}

export function VantaBackground({ className = '' }: VantaBackgroundProps) {
  const vantaRef = useRef<HTMLDivElement>(null)
  const [vantaEffect, setVantaEffect] = useState<any>(null)

  useEffect(() => {
    let effect: any = null
    let mounted = true

    const loadScript = (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        // Check if script already exists
        const existingScript = document.querySelector(`script[src="${src}"]`)
        if (existingScript) {
          resolve()
          return
        }

        const script = document.createElement('script')
        script.src = src
        script.async = true
        script.onload = () => resolve()
        script.onerror = () =>
          reject(new Error(`Failed to load script: ${src}`))
        document.head.appendChild(script)
      })
    }

    const initVanta = () => {
      if (!vantaRef.current || !mounted) return

      // Clean up existing effect
      if (vantaEffect) {
        vantaEffect.destroy()
        setVantaEffect(null)
      }

      // Check if VANTA and THREE are available
      if (window.VANTA && window.VANTA.HALO && vantaRef.current) {
        try {
          effect = window.VANTA.HALO({
            el: vantaRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
          })

          if (effect && mounted) {
            setVantaEffect(effect)
          }
        } catch (error) {
          console.error('Vanta HALO initialization error:', error)
        }
      }
    }

    const setVanta = async () => {
      if (!mounted) return

      try {
        // Load THREE.js from CDN
        await loadScript(
          'https://cdnjs.cloudflare.com/ajax/libs/three.js/r121/three.min.js'
        )

        // Load Vanta HALO from CDN
        await loadScript(
          'https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.halo.min.js'
        )

        // Small delay to ensure scripts are fully loaded
        setTimeout(() => {
          if (mounted) {
            initVanta()
          }
        }, 100)
      } catch (error) {
        console.error('Failed to load Vanta scripts:', error)
      }
    }

    // Initialize Vanta
    setVanta()

    return () => {
      mounted = false
      if (effect) {
        effect.destroy()
        effect = null
      }
    }
  }, [])

  return (
    <div
      ref={vantaRef}
      className={`fixed inset-0 z-0 w-full  ${className}`}
      style={{
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }}
    />
  )
}
