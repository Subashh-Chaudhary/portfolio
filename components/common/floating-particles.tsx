'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface ParticleSpec {
    initialX: number
    initialY: number
    targetX: number
    targetY: number
    duration: number
}

interface FloatingParticlesProps {
    count?: number
    colorClass?: string
}

/**
 * Client-mounted floating ambient particles that avoid SSR/CSR hydration mismatches.
 */
export function FloatingParticles({
    count = 15,
    colorClass = 'bg-blue-400/30',
}: FloatingParticlesProps) {
    const [particles, setParticles] = useState<ParticleSpec[]>([])

    useEffect(() => {
        const width = window.innerWidth
        const height = window.innerHeight
        setParticles(
            Array.from({ length: count }, () => ({
                initialX: Math.random() * width,
                initialY: Math.random() * height,
                targetX: Math.random() * width,
                targetY: Math.random() * height,
                duration: Math.random() * 10 + 10,
            }))
        )
    }, [count])

    if (particles.length === 0) {
        return null
    }

    return (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {particles.map((p, i) => (
                <motion.div
                    key={i}
                    className={`absolute w-1 h-1 rounded-full ${colorClass}`}
                    initial={{ x: p.initialX, y: p.initialY }}
                    animate={{ x: [p.initialX, p.targetX], y: [p.initialY, p.targetY] }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: 'linear',
                    }}
                />
            ))}
        </div>
    )
}
