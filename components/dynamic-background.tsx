"use client"

import { useEffect, useState } from "react"

export function DynamicBackground() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; speed: number }>>(
    [],
  )

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 2 + 0.5,
    }))
    setParticles(newParticles)

    const interval = setInterval(() => {
      setParticles((prev) =>
        prev.map((particle) => ({
          ...particle,
          y: particle.y > 100 ? -5 : particle.y + particle.speed * 0.1,
        })),
      )
    }, 50)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 animate-gradient-shift" />

      {/* Floating particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-indigo-200/30 animate-float"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: `${particle.id * 0.1}s`,
            animationDuration: `${3 + particle.speed}s`,
          }}
        />
      ))}

      {/* Geometric shapes */}
      <div className="absolute top-20 left-20 w-32 h-32 border border-indigo-200/50 rounded-full animate-spin-slow" />
      <div className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-r from-cyan-200/30 to-indigo-200/30 rounded-lg animate-pulse" />
      <div className="absolute top-1/2 left-10 w-16 h-16 border-2 border-indigo-300/40 rotate-45 animate-bounce-slow" />
    </div>
  )
}
