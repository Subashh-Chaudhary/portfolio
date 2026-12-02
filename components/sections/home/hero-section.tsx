'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { personalInfo } from '@/data/personal'
import { Terminal, Cpu, Network, Code2 } from 'lucide-react'
import HeroVoxelPortrait from '@/components/three/HeroVoxelPortrait'
import { TerminalModal } from '@/components/common/terminal-modal'
import { usePerformanceMonitor } from '@/hooks'

// Scramble text effect component - time-based requestAnimationFrame with stable hit box
const ScrambleText = ({ text, durationMs = 850 }: { text: string; durationMs?: number }) => {
    const [display, setDisplay] = useState(text)
    const animationRef = React.useRef<number | null>(null)
    const isScramblingRef = React.useRef(false)
    const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?'

    const scramble = () => {
        if (isScramblingRef.current) return
        isScramblingRef.current = true

        const startTime = performance.now()
        let lastStepTime = 0

        const animate = (now: number) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / durationMs, 1)
            const resolvedCount = Math.floor(progress * text.length)

            // Throttle character jitter to ~30fps for readability while resolving smoothly
            if (now - lastStepTime >= 32 || progress >= 1) {
                lastStepTime = now
                setDisplay(
                    text
                        .split('')
                        .map((letter, index) => {
                            if (index < resolvedCount) return text[index]
                            return chars[Math.floor(Math.random() * chars.length)]
                        })
                        .join('')
                )
            }

            if (progress < 1) {
                animationRef.current = requestAnimationFrame(animate)
            } else {
                setDisplay(text)
                animationRef.current = null
                isScramblingRef.current = false
            }
        }

        animationRef.current = requestAnimationFrame(animate)
    }

    // Cleanup on unmount
    React.useEffect(() => {
        return () => {
            if (animationRef.current !== null) {
                cancelAnimationFrame(animationRef.current)
            }
        }
    }, [])

    return (
        <span onMouseEnter={scramble} className="relative inline-block cursor-default">
            <span className="sr-only">{text}</span>
            <span className="invisible select-none" aria-hidden="true">{text}</span>
            <span className="absolute inset-0 whitespace-nowrap" aria-hidden="true">{display}</span>
        </span>
    )
}

export function HeroSection() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0, pixelX: 0, pixelY: 0 })
    const [isHoveringVoxels, setIsHoveringVoxels] = useState(false)
    const [shouldLoadVoxels, setShouldLoadVoxels] = useState(false)
    const [isTerminalOpen, setIsTerminalOpen] = useState(false)
    const sectionRef = useRef<HTMLElement>(null)

    // Intersection observer to lazy load 3D portrait
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setShouldLoadVoxels(true)
                }
            },
            { threshold: 0.1 }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        let rafId: number
        let lastTime = 0
        const throttleDelay = 32 // Increased from 16ms to 32ms (~30fps, sufficient for smooth tracking)

        const handleMouseMove = (e: MouseEvent) => {
            const currentTime = Date.now()
            if (currentTime - lastTime < throttleDelay) return

            lastTime = currentTime

            if (rafId) cancelAnimationFrame(rafId)
            rafId = requestAnimationFrame(() => {
                setMousePosition({
                    x: (e.clientX / window.innerWidth) * 2 - 1,
                    y: (e.clientY / window.innerHeight) * 2 - 1,
                    pixelX: e.clientX,
                    pixelY: e.clientY,
                })
            })
        }

        window.addEventListener('mousemove', handleMouseMove, { passive: true })
        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            if (rafId) cancelAnimationFrame(rafId)
        }
    }, [])

    const { fps, tier } = usePerformanceMonitor()

    return (
        <section
            ref={sectionRef}
            className="h-screen max-h-screen flex items-center justify-center relative overflow-hidden bg-black"
        >
            {/* Custom Tech Cursor */}
            {isHoveringVoxels && (
                <div
                    className="fixed pointer-events-none z-50 mix-blend-difference"
                    style={{
                        left: mousePosition.pixelX,
                        top: mousePosition.pixelY,
                        transform: 'translate(-50%, -50%)'
                    }}
                >
                    <div className="relative flex items-center justify-center w-12 h-12">
                        <div className="absolute w-full h-full border border-white/50 rounded-full animate-[spin_3s_linear_infinite]" />
                        <div className="absolute w-8 h-8 border border-blue-500/50 rounded-full animate-[spin_2s_linear_infinite_reverse]" />
                        <div className="w-1 h-1 bg-white rounded-full" />
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-0.5 h-2 bg-white/50" />
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 w-0.5 h-2 bg-white/50" />
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-2 h-0.5 bg-white/50" />
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-2 h-0.5 bg-white/50" />
                    </div>
                </div>
            )}

            {/* Background Grid & Data Lines - use content-visibility for better performance */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ contentVisibility: 'auto' }}>
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
                <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-blue-500 to-transparent" />
                <div className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-purple-500 to-transparent" />

                {/* Crosshairs */}
                <div className="absolute top-10 left-10 w-4 h-4 border-t border-l border-white/30" />
                <div className="absolute top-10 right-10 w-4 h-4 border-t border-r border-white/30" />
                <div className="absolute bottom-10 left-10 w-4 h-4 border-b border-l border-white/30" />
                <div className="absolute bottom-10 right-10 w-4 h-4 border-b border-r border-white/30" />
            </div>

            {/* Voxel Portrait - Full Screen Background */}
            {shouldLoadVoxels && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="absolute inset-0 z-0 pointer-events-auto ml-0 sm:ml-[5%] md:ml-[10%] lg:ml-[15%] xl:ml-[15%] 2xl:ml-[12%] cursor-none"
                    onMouseEnter={() => setIsHoveringVoxels(true)}
                    onMouseLeave={() => setIsHoveringVoxels(false)}
                    style={{ willChange: 'transform' }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-black z-10 pointer-events-none" />
                    <div className="relative w-full h-full">
                        <HeroVoxelPortrait tier={tier} />
                    </div>
                </motion.div>
            )}

            {/* HUD Elements */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 lg:top-8 lg:left-8 xl:top-8 xl:left-8 2xl:top-10 2xl:left-10 z-20 font-mono text-[5px] sm:text-[7px] md:text-xs lg:text-xs xl:text-xs 2xl:text-xs text-blue-400/60 hidden md:block">
                <div>SYS.STATUS: ONLINE</div>
                <div>SEC.LEVEL: UNRESTRICTED</div>
                <div>LOC: {personalInfo.location.toUpperCase()}</div>
            </div>

            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 lg:top-8 lg:right-8 xl:top-8 xl:right-8 2xl:top-10 2xl:right-10 z-20 font-mono text-[5px] sm:text-[7px] md:text-xs lg:text-xs xl:text-xs 2xl:text-xs text-purple-400/60 hidden md:block text-right">
                <div>COORD: {mousePosition.x.toFixed(2)}, {mousePosition.y.toFixed(2)}</div>
                <div>RENDER: VOXEL_ENGINE_V1 ({(tier || 'high').toUpperCase()})</div>
                <div>FPS: {fps ?? 60}</div>
            </div>

            {/* Main Content */}
            <div 
                className="relative z-10 w-full h-full mx-auto px-4 sm:px-5 md:px-6 lg:px-8 xl:px-8 2xl:px-12 flex flex-col justify-center pointer-events-none select-none"
            >
                <div className="w-full pointer-events-auto">


                    {/* Role Tag */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="flex items-center gap-3 mb-6 backdrop-blur-sm md:backdrop-blur-none bg-black/20 md:bg-transparent p-3 md:p-0 rounded-md md:rounded-none w-fit"
                    >
                        <div className="h-px w-8 sm:w-10 md:w-12 lg:w-12 xl:w-12 2xl:w-16 bg-blue-500" />
                        <span className="font-mono text-blue-400 text-[9px] sm:text-[10px] md:text-xs lg:text-sm xl:text-sm 2xl:text-base tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em]">
                            FULL_STACK_DEVELOPER
                        </span>
                    </motion.div>

                    {/* Massive Typography */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        className="backdrop-blur-sm md:backdrop-blur-none bg-black/20 md:bg-transparent p-4 md:p-0 rounded-lg md:rounded-none w-fit" style={{ willChange: 'transform, opacity' }}>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-black tracking-tighter text-white mix-blend-difference leading-[0.9]">
                            <div className="flex flex-col">
                                <span className="hover:text-blue-500 transition-colors duration-300" style={{ willChange: 'color' }}>
                                    <ScrambleText text="SUBASH" />
                                </span>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white hover:from-blue-400 hover:to-purple-400 transition-all duration-500" style={{ willChange: 'background-image' }}>
                                    THARU
                                </span>
                            </div>
                        </h1>
                    </motion.div>

                    {/* Floating Tech Icons */}
                    <div className="absolute right-48 lg:right-56 xl:right-72 2xl:right-96 top-24 hidden lg:flex flex-col gap-3 lg:gap-4 xl:gap-4 2xl:gap-5 text-white/40">
                        <Code2 className="w-5 h-5 lg:w-6 lg:h-6 xl:w-6 xl:h-6 2xl:w-8 2xl:h-8" />
                        <Terminal className="w-5 h-5 lg:w-6 lg:h-6 xl:w-6 xl:h-6 2xl:w-8 2xl:h-8" />
                        <Network className="w-5 h-5 lg:w-6 lg:h-6 xl:w-6 xl:h-6 2xl:w-8 2xl:h-8" />
                        <Cpu className="w-5 h-5 lg:w-6 lg:h-6 xl:w-6 xl:h-6 2xl:w-8 2xl:h-8" />
                    </div>

                    {/* Bio / Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.3 }}
                        className="mt-4 sm:mt-5 md:mt-6 lg:mt-8 xl:mt-8 2xl:mt-10 text-xs sm:text-sm md:text-base lg:text-lg xl:text-lg 2xl:text-xl text-gray-400 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-xl xl:max-w-xl 2xl:max-w-2xl font-light border-l-2 border-white/10 pl-3 sm:pl-4 md:pl-5 lg:pl-6 xl:pl-6 2xl:pl-8 backdrop-blur-sm md:backdrop-blur-none bg-black/20 md:bg-transparent p-3 md:p-0 rounded-md md:rounded-none"
                    >
                        {personalInfo.tagline}
                    </motion.p>

                    {/* Interactive Controls */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.4 }}
                        className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-12 2xl:mt-16 flex flex-wrap gap-3 sm:gap-4 md:gap-5 lg:gap-6 xl:gap-6 2xl:gap-8 items-center"
                    >
                        <button
                            onClick={() => setIsTerminalOpen(true)}
                            className="group relative px-4 sm:px-5 md:px-6 lg:px-8 xl:px-8 2xl:px-10 py-2 sm:py-2.5 md:py-2.5 lg:py-3 xl:py-3 2xl:py-4 bg-white text-black font-bold text-[9px] sm:text-[10px] md:text-xs lg:text-sm xl:text-sm 2xl:text-base tracking-wider sm:tracking-wide md:tracking-widest uppercase overflow-hidden hover:bg-blue-500 hover:text-white transition-colors duration-300"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                SU_BASH_TERMINAL
                                <Terminal className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 lg:w-4 lg:h-4 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5" />
                            </span>
                        </button>

                        <Link
                            href="/contact"
                            className="px-4 sm:px-5 md:px-6 lg:px-8 xl:px-8 2xl:px-10 py-2 sm:py-2.5 md:py-2.5 lg:py-3 xl:py-3 2xl:py-4 border border-white/20 text-white font-mono text-[9px] sm:text-[10px] md:text-xs lg:text-sm xl:text-sm 2xl:text-base hover:bg-white/5 transition-colors"
                        >
                            ./contact_me.sh
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Drag Label - Bottom Center */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 }}
                className="absolute bottom-16 sm:bottom-20 md:bottom-20 lg:bottom-24 xl:bottom-24 2xl:bottom-28 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
            >
                <div className="bg-black/80 backdrop-blur-md rounded-full px-3 sm:px-4 md:px-4 lg:px-5 xl:px-5 2xl:px-6 py-1.5 sm:py-2 md:py-2 lg:py-2.5 xl:py-2.5 2xl:py-3 border border-white/10 flex items-center gap-1.5 sm:gap-2 md:gap-2 lg:gap-2 xl:gap-2 2xl:gap-3">
                    <span className="animate-pulse text-blue-400">🖱️</span>
                    <span className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-xs xl:text-xs 2xl:text-sm font-mono text-gray-300 tracking-wide sm:tracking-wider md:tracking-widest uppercase">
                        Drag to rotate • Scroll to zoom
                    </span>
                </div>
            </motion.div>

            <TerminalModal isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
        </section>
    )
}
