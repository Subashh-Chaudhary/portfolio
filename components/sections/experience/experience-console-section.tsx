'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
    ArrowUpRight,
    Award,
    Briefcase,
    Building2,
    Calendar,
    ChevronDown,
    ChevronUp,
    Code2,
    ExternalLink,
    MapPin,
    Tag,
    TrendingUp,
} from 'lucide-react'
import { experiences } from '@/data/experience'
import { staggerContainer, staggerItem } from '@/lib/animations/framer/variants'
import { FloatingParticles } from '@/components/common/floating-particles'
import { GlitchText } from '@/components/common/glitch-text'
import type { Experience } from '@/types'

const STACK_FILTERS = [
    'All',
    'NestJS',
    'TypeScript',
    'PostgreSQL',
    'MongoDB',
    'GraphQL',
    'Docker',
    'Azure',
    'React Native',
    'Go',
] as const

type StackFilter = (typeof STACK_FILTERS)[number]

const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

const calculateDuration = (startDate: string, endDate?: string) => {
    const start = new Date(startDate)
    const end = endDate ? new Date(endDate) : new Date()

    const totalMonths = Math.max(
        1,
        (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1
    )
    const years = Math.floor(totalMonths / 12)
    const months = totalMonths % 12

    if (years === 0) return `${months} ${months === 1 ? 'month' : 'months'}`
    if (months === 0) return `${years} ${years === 1 ? 'year' : 'years'}`
    return `${years}y ${months}m`
}

const calculateTotalYears = () => {
    const intervals = experiences
        .map((exp) => {
            const start = new Date(exp.startDate)
            const end = exp.current ? new Date() : new Date(exp.endDate!)
            return {
                startMonth: start.getFullYear() * 12 + start.getMonth(),
                endMonth: end.getFullYear() * 12 + end.getMonth(),
            }
        })
        .sort((a, b) => a.startMonth - b.startMonth)

    const merged: Array<{ startMonth: number; endMonth: number }> = []
    for (const interval of intervals) {
        const last = merged[merged.length - 1]
        if (!last || interval.startMonth > last.endMonth + 1) {
            merged.push({ ...interval })
        } else {
            last.endMonth = Math.max(last.endMonth, interval.endMonth)
        }
    }

    const totalMonths = merged.reduce((sum, iv) => sum + (iv.endMonth - iv.startMonth + 1), 0)
    return Math.floor(totalMonths / 12)
}

const matchesTechFilter = (exp: Experience, filter: StackFilter) => {
    if (filter === 'All') return true
    const needle = filter.toLowerCase()
    const allTechs = [
        ...exp.technologies,
        ...(exp.roles?.flatMap((r) => r.technologies || []) || []),
    ]
    return allTechs.some((t) => t.toLowerCase().includes(needle))
}

export function ExperienceConsoleSection() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [activeFilter, setActiveFilter] = useState<StackFilter>('All')
    const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({})
    const [expandedInternships, setExpandedInternships] = useState<Record<string, boolean>>({})

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 2 - 1,
                y: (e.clientY / window.innerHeight) * 2 - 1,
            })
        }
        window.addEventListener('mousemove', handleMouseMove, { passive: true })
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    const totalYears = useMemo(() => calculateTotalYears(), [])
    const totalCompanies = experiences.length
    const techCount = useMemo(() => {
        const all = new Set([
            ...experiences.flatMap((exp) => exp.technologies || []),
            ...experiences.flatMap((exp) => exp.roles?.flatMap((r) => r.technologies || []) || []),
        ])
        return all.size
    }, [])

    const filteredExperiences = useMemo(
        () => experiences.filter((exp) => matchesTechFilter(exp, activeFilter)),
        [activeFilter]
    )

    const toggleCard = (id: string) => {
        setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }))
    }

    const toggleInternship = (id: string) => {
        setExpandedInternships((prev) => ({ ...prev, [id]: !prev[id] }))
    }

    return (
        <>
            {/* HERO SECTION — matches About / Work / Skills / Contact */}
            <motion.section
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="relative py-16 sm:py-20 md:py-24 lg:py-32 xl:py-40 bg-black overflow-hidden"
            >
                {/* Gradient Background */}
                <div className="absolute inset-0 z-0 opacity-30">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-teal-500/10" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]" />
                </div>

                {/* Floating Particles */}
                <FloatingParticles count={15} colorClass="bg-cyan-400/30" />

                {/* Background Grid & Crosshairs */}
                <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
                    <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-teal-500 to-transparent" />
                    <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-cyan-500 to-transparent" />
                    <div className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-teal-500 to-transparent" />

                    <div className="absolute top-10 left-10 w-4 h-4 border-t border-l border-cyan-400/50" />
                    <div className="absolute top-10 right-10 w-4 h-4 border-t border-r border-blue-400/50" />
                    <div className="absolute bottom-10 left-10 w-4 h-4 border-b border-l border-blue-400/50" />
                    <div className="absolute bottom-10 right-10 w-4 h-4 border-b border-r border-teal-400/50" />
                </div>

                {/* HUD Elements */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 z-20 font-mono text-[10px] md:text-xs text-cyan-400/60 hidden md:block">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span>MODULE: EXPERIENCE_LOG</span>
                    </div>
                    <div>STATUS: ACTIVE</div>
                    <div>COMPANIES: {totalCompanies}</div>
                </div>

                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 z-20 font-mono text-[10px] md:text-xs text-teal-400/60 hidden md:block text-right">
                    <div>COORD: {mousePosition.x.toFixed(2)}, {mousePosition.y.toFixed(2)}</div>
                    <div>RENDER: TIMELINE_ENGINE_V2</div>
                    <div className="flex items-center justify-end gap-2">
                        <span>MODE: PROFESSIONAL</span>
                        <Briefcase className="w-3 h-3" />
                    </div>
                </div>

                {/* Main Hero Content */}
                <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
                    <motion.div variants={staggerItem}>
                        {/* Role Tag */}
                        <div className="flex items-center gap-3 mb-6 sm:mb-8">
                            <div className="h-px w-12 sm:w-16 md:w-20 bg-gradient-to-r from-blue-500 to-cyan-500" />
                            <span className="font-mono text-cyan-400 text-[10px] sm:text-xs md:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase flex items-center gap-2">
                                <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                                PROFESSIONAL_JOURNEY
                            </span>
                        </div>

                        {/* Title */}
                        <motion.h1
                            variants={staggerItem}
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-black tracking-tighter text-white mb-6 sm:mb-8 md:mb-10"
                        >
                            <span className="text-gray-400">
                                <GlitchText text="WORK" primaryClass="text-cyan-500" secondaryClass="text-teal-500" />
                            </span>
                            <br />
                            <span className="relative inline-block hover:text-cyan-500 transition-colors duration-300">
                                <GlitchText text="EXPERIENCE" primaryClass="text-cyan-500" secondaryClass="text-teal-500" />
                                <motion.span
                                    className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500"
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '100%' }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.5 }}
                                />
                            </span>
                        </motion.h1>

                        {/* Description */}
                        <motion.div
                            variants={staggerItem}
                            className="mb-8 sm:mb-10 md:mb-12 relative"
                        >
                            <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-blue-500 via-cyan-500 to-teal-500 rounded-full" />
                            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 font-light pl-4 sm:pl-6 md:pl-8 leading-relaxed max-w-3xl">
                                Building production NestJS monorepos, multi-tenant SaaS platforms, Azure cloud messaging pipelines, and scalable government systems.
                            </p>
                        </motion.div>

                        {/* Stats Cards */}
                        <motion.div
                            variants={staggerItem}
                            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 md:gap-6"
                        >
                            {[
                                { icon: Calendar, label: 'Years Experience', value: totalYears, gradient: 'from-blue-500 to-cyan-500', iconHover: 'group-hover:text-cyan-400', suffix: '+' },
                                { icon: Building2, label: 'Companies', value: totalCompanies, gradient: 'from-cyan-500 to-teal-500', iconHover: 'group-hover:text-teal-400', suffix: '' },
                                { icon: Code2, label: 'Technologies', value: techCount, gradient: 'from-teal-500 to-emerald-500', iconHover: 'group-hover:text-emerald-400', suffix: '+' },
                            ].map((stat, idx) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ y: -5, scale: 1.02 }}
                                    className="group relative bg-gradient-to-br from-gray-900 to-black border border-white/10 hover:border-transparent transition-all duration-300 p-4 sm:p-5 md:p-6 overflow-hidden"
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                                    <div className="relative z-10">
                                        <stat.icon className={`w-5 h-5 sm:w-6 sm:h-6 mb-3 text-gray-400 ${stat.iconHover} transition-colors duration-300`} />
                                        <div className="font-mono text-[10px] sm:text-xs text-gray-500 uppercase mb-1">{stat.label}</div>
                                        <div className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
                                            {stat.value}{stat.suffix}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </motion.section>

            {/* TIMELINE SECTION — matches EducationSection & FeaturedWorkSection */}
            <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-black overflow-hidden">
                {/* Ambient Gradient & Grid */}
                <div className="absolute inset-0 z-0 opacity-20">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-teal-500/10" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(6,182,212,0.1),transparent_50%)]" />
                </div>

                <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
                    <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-teal-500 to-transparent" />
                    <div className="absolute left-1/3 top-0 w-px h-full bg-gradient-to-b from-transparent via-cyan-500/30 to-transparent" />
                    <div className="absolute right-1/3 top-0 w-px h-full bg-gradient-to-b from-transparent via-teal-500/30 to-transparent" />
                </div>

                <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
                    {/* Section Header + Filter Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-8 sm:mb-10 md:mb-12 lg:mb-16"
                    >
                        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                            <div className="h-px w-8 sm:w-12 md:w-16 bg-gradient-to-r from-blue-500 to-cyan-500" />
                            <span className="font-mono text-cyan-400 text-[10px] sm:text-xs md:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase flex items-center gap-2">
                                <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
                                CAREER_TIMELINE
                            </span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tighter text-white mb-4 sm:mb-5 md:mb-6">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-gray-500">
                                PROFESSIONAL
                            </span>
                            <br />
                            <span className="relative inline-block hover:text-cyan-500 transition-colors duration-300">
                                HISTORY
                                <motion.span
                                    className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500"
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '100%' }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.3 }}
                                />
                            </span>
                        </h2>

                        <div className="relative pl-4 mb-6 sm:mb-8">
                            <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-blue-500 via-cyan-500 to-teal-500 rounded-full" />
                            <p className="text-gray-300 max-w-2xl font-light text-sm sm:text-base md:text-lg">
                                A chronological view of roles, promotions, and production systems shipped across organizations.
                            </p>
                        </div>

                        {/* Stack Filter Tabs (consistent with /work filter tabs) */}
                        <div className="flex flex-wrap gap-2">
                            {STACK_FILTERS.map((filter) => {
                                const isActive = activeFilter === filter
                                return (
                                    <button
                                        key={filter}
                                        type="button"
                                        onClick={() => setActiveFilter(filter)}
                                        className={`px-3.5 py-1.5 rounded-lg font-mono text-xs uppercase tracking-wider border transition-all ${
                                            isActive
                                                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-transparent shadow-lg shadow-cyan-500/20'
                                                : 'bg-white/[0.03] text-gray-400 border-white/10 hover:text-white hover:border-cyan-500/40'
                                        }`}
                                    >
                                        {filter}
                                    </button>
                                )
                            })}
                        </div>
                    </motion.div>

                    {/* Timeline Cards */}
                    <div className="relative space-y-6 sm:space-y-8">
                        <div className="absolute left-4 sm:left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-cyan-500 to-teal-500 hidden md:block" />

                        {filteredExperiences.map((exp, index) => {
                            const hasMultiRoles = !!exp.roles && exp.roles.length > 1
                            const isExpanded = !!expandedCards[exp.id]
                            const visibleBullets = isExpanded
                                ? exp.responsibilities
                                : exp.responsibilities.slice(0, 3)

                            return (
                                <motion.div
                                    key={exp.id}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    className="relative"
                                >
                                    {/* Timeline Dot */}
                                    <div
                                        className={`absolute left-4 sm:left-6 md:left-8 top-8 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-black hidden md:block z-10 ${
                                            exp.current
                                                ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                                                : 'bg-gradient-to-r from-blue-500 to-cyan-500'
                                        }`}
                                    />

                                    <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-white/10 hover:border-transparent transition-all duration-300 md:ml-16 overflow-hidden">
                                        {/* Hover Gradient & Corner Accents */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/15 via-cyan-500/15 to-teal-500/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-blue-500 opacity-0 group-hover:opacity-100 transition-opacity z-20" />
                                        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity z-20" />
                                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity z-20" />
                                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-teal-500 opacity-0 group-hover:opacity-100 transition-opacity z-20" />

                                        <div className="relative z-10 p-5 sm:p-6 md:p-8 space-y-5">
                                            {/* Card Header */}
                                            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 sm:gap-3 mb-2">
                                                        <div className="p-2 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg shrink-0">
                                                            <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
                                                        </div>
                                                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                                                            {hasMultiRoles ? exp.company : exp.position}
                                                        </h3>
                                                    </div>

                                                    {!hasMultiRoles && (
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <Building2 className="w-4 h-4 text-cyan-400 shrink-0" />
                                                            {exp.companyUrl ? (
                                                                <a
                                                                    href={exp.companyUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="text-base sm:text-lg text-cyan-400 font-medium hover:underline inline-flex items-center gap-1.5"
                                                                >
                                                                    <span>{exp.company}</span>
                                                                    <ExternalLink className="w-3.5 h-3.5" />
                                                                </a>
                                                            ) : (
                                                                <span className="text-base sm:text-lg text-cyan-400 font-medium">
                                                                    {exp.company}
                                                                </span>
                                                            )}
                                                        </div>
                                                    )}

                                                    {hasMultiRoles && exp.companyUrl && (
                                                        <div className="mb-2">
                                                            <a
                                                                href={exp.companyUrl}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="font-mono text-xs text-cyan-400/90 hover:underline inline-flex items-center gap-1"
                                                            >
                                                                <span>{exp.companyUrl.replace('https://', '')}</span>
                                                                <ExternalLink className="w-3 h-3" />
                                                            </a>
                                                        </div>
                                                    )}

                                                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                                                        {exp.description}
                                                    </p>
                                                </div>

                                                <div className="hidden sm:flex flex-col items-end gap-2 shrink-0">
                                                    {exp.current && (
                                                        <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 px-3 py-1.5 rounded-lg">
                                                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                                            <span className="font-mono text-xs text-green-400 uppercase">Current</span>
                                                        </div>
                                                    )}
                                                    {hasMultiRoles && (
                                                        <div className="flex items-center gap-1.5 bg-cyan-500/10 border border-cyan-500/30 px-3 py-1.5 rounded-lg">
                                                            <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
                                                            <span className="font-mono text-xs text-cyan-300 uppercase">
                                                                {exp.roles!.length} Roles • Promoted
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Date & Location Row */}
                                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-4 h-4 text-gray-500" />
                                                    <span className="font-mono">
                                                        {formatDate(exp.startDate)} –{' '}
                                                        {exp.current ? 'Present' : formatDate(exp.endDate!)}
                                                    </span>
                                                    <span className="px-2 py-0.5 bg-white/5 rounded text-xs text-gray-400 font-mono">
                                                        {calculateDuration(exp.startDate, exp.endDate)}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <MapPin className="w-4 h-4 text-gray-500" />
                                                    <span>{exp.location}</span>
                                                    <span className="text-gray-600">•</span>
                                                    <span className="capitalize text-gray-500">{exp.locationType}</span>
                                                </div>
                                            </div>

                                            {/* Role Progression OR Single-Role Deliverables */}
                                            {hasMultiRoles ? (
                                                <div className="pt-3 border-t border-white/10 space-y-5">
                                                    <div className="font-mono text-xs text-cyan-400 uppercase flex items-center gap-2">
                                                        <TrendingUp className="w-3.5 h-3.5" />
                                                        Career Progression ({exp.roles!.length} Roles)
                                                    </div>

                                                    <div className="relative pl-5 sm:pl-6 border-l border-cyan-500/30 space-y-6">
                                                        {exp.roles!.map((role, roleIdx) => {
                                                            const isOrigin = roleIdx > 0 && !role.promoted
                                                            const originOpen = !isOrigin || !!expandedInternships[role.id]
                                                            const roleBullets = isExpanded
                                                                ? role.responsibilities
                                                                : role.responsibilities.slice(0, 3)

                                                            return (
                                                                <div key={role.id} className="relative">
                                                                    <div
                                                                        className={`absolute -left-[25px] sm:-left-[29px] top-1.5 w-2.5 h-2.5 rounded-full ${
                                                                            role.promoted
                                                                                ? 'bg-cyan-400 ring-4 ring-cyan-500/20'
                                                                                : 'bg-gray-500'
                                                                        }`}
                                                                    />

                                                                    {isOrigin && !originOpen ? (
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => toggleInternship(role.id)}
                                                                            className="flex flex-wrap items-center gap-2 text-left font-mono text-xs text-gray-400 hover:text-cyan-300 transition-colors"
                                                                        >
                                                                            <span>
                                                                                + {role.position} ({formatDate(role.startDate)} – {formatDate(role.endDate!)} · {calculateDuration(role.startDate, role.endDate)})
                                                                            </span>
                                                                            <ChevronDown className="w-3.5 h-3.5" />
                                                                        </button>
                                                                    ) : (
                                                                        <div className="space-y-3">
                                                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                                                <div className="flex flex-wrap items-center gap-2">
                                                                                    <h4 className="text-base sm:text-lg font-bold text-white">
                                                                                        {role.position}
                                                                                    </h4>
                                                                                    {role.promoted && (
                                                                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 font-mono text-[10px] text-cyan-300 uppercase">
                                                                                            <ArrowUpRight className="w-3 h-3" />
                                                                                            Promoted
                                                                                        </span>
                                                                                    )}
                                                                                </div>
                                                                                <div className="flex items-center gap-2 font-mono text-xs text-gray-400">
                                                                                    <span>
                                                                                        {formatDate(role.startDate)} –{' '}
                                                                                        {role.current ? 'Present' : formatDate(role.endDate!)}
                                                                                    </span>
                                                                                    <span className="px-2 py-0.5 bg-white/5 rounded text-[11px]">
                                                                                        {calculateDuration(role.startDate, role.endDate)}
                                                                                    </span>
                                                                                    {isOrigin && (
                                                                                        <button
                                                                                            type="button"
                                                                                            onClick={() => toggleInternship(role.id)}
                                                                                            className="text-cyan-400 hover:underline ml-1"
                                                                                        >
                                                                                            Collapse
                                                                                        </button>
                                                                                    )}
                                                                                </div>
                                                                            </div>

                                                                            <p className="text-sm text-gray-400 leading-relaxed">
                                                                                {role.description}
                                                                            </p>

                                                                            <ul className="space-y-2">
                                                                                {roleBullets.map((resp, idx) => (
                                                                                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-300 leading-relaxed">
                                                                                        <span className="text-cyan-400 mt-1">▹</span>
                                                                                        <span>{resp}</span>
                                                                                    </li>
                                                                                ))}
                                                                            </ul>

                                                                            {isExpanded && role.achievements.length > 0 && (
                                                                                <ul className="space-y-1.5 pt-2 border-t border-white/5">
                                                                                    {role.achievements.map((ach, idx) => (
                                                                                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                                                                                            <span className="text-emerald-400 mt-0.5">✓</span>
                                                                                            <span>{ach}</span>
                                                                                        </li>
                                                                                    ))}
                                                                                </ul>
                                                                            )}
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            )
                                                        })}
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() => toggleCard(exp.id)}
                                                        className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                                                    >
                                                        {isExpanded ? (
                                                            <>
                                                                <span>Show summary</span>
                                                                <ChevronUp className="w-3.5 h-3.5" />
                                                            </>
                                                        ) : (
                                                            <>
                                                                <span>Show all responsibilities &amp; outcomes</span>
                                                                <ChevronDown className="w-3.5 h-3.5" />
                                                            </>
                                                        )}
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="pt-3 border-t border-white/10 space-y-3">
                                                    <div className="font-mono text-xs text-cyan-400 uppercase flex items-center gap-2">
                                                        <Award className="w-3 h-3" />
                                                        Key Responsibilities
                                                    </div>
                                                    <ul className="space-y-2">
                                                        {visibleBullets.map((resp, idx) => (
                                                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-300 leading-relaxed">
                                                                <span className="text-cyan-400 mt-1">▹</span>
                                                                <span>{resp}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                    {exp.responsibilities.length > 3 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => toggleCard(exp.id)}
                                                            className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                                                        >
                                                            {isExpanded ? (
                                                                <>
                                                                    <span>Show less</span>
                                                                    <ChevronUp className="w-3.5 h-3.5" />
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <span>Show {exp.responsibilities.length - 3} more</span>
                                                                    <ChevronDown className="w-3.5 h-3.5" />
                                                                </>
                                                            )}
                                                        </button>
                                                    )}
                                                </div>
                                            )}

                                            {/* Related Case Studies */}
                                            {exp.relatedProjects && exp.relatedProjects.length > 0 && (
                                                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
                                                    <span className="font-mono text-xs text-gray-500 uppercase mr-1">
                                                        Related Projects:
                                                    </span>
                                                    {exp.relatedProjects.map((proj) => (
                                                        <Link
                                                            key={proj.slug}
                                                            href={`/work/${proj.slug}`}
                                                            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-purple-500/10 border border-purple-500/30 font-mono text-xs text-purple-300 hover:bg-purple-500/20 hover:border-purple-400/50 transition-colors"
                                                        >
                                                            <span>{proj.title}</span>
                                                            <ArrowUpRight className="w-3.5 h-3.5" />
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Technologies */}
                                            {exp.technologies && exp.technologies.length > 0 && (
                                                <div className="pt-3 border-t border-white/10">
                                                    <div className="font-mono text-xs text-cyan-400 uppercase mb-3 flex items-center gap-2">
                                                        <Tag className="w-3 h-3" />
                                                        Technologies
                                                    </div>
                                                    <div className="flex flex-wrap gap-2">
                                                        {exp.technologies.map((tech) => {
                                                            const highlighted =
                                                                activeFilter !== 'All' &&
                                                                tech.toLowerCase().includes(activeFilter.toLowerCase())
                                                            return (
                                                                <span
                                                                    key={tech}
                                                                    className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                                                                        highlighted
                                                                            ? 'bg-cyan-500/25 border-cyan-400 text-white'
                                                                            : 'bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-cyan-500/30 text-cyan-300'
                                                                    }`}
                                                                >
                                                                    {tech}
                                                                </span>
                                                            )
                                                        })}
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Bottom Status Bar */}
                                        <div className="relative z-10 px-5 sm:px-6 md:px-8 py-2 border-t border-white/10 bg-black/50">
                                            <div className="flex items-center justify-between">
                                                <span className="font-mono text-[9px] sm:text-[10px] text-gray-600 uppercase">
                                                    Company #{String(index + 1).padStart(2, '0')}
                                                </span>
                                                <div className="flex items-center gap-1.5">
                                                    <div className={`w-1.5 h-1.5 rounded-full ${exp.current ? 'bg-green-500 animate-pulse' : 'bg-cyan-500'}`} />
                                                    <span className="font-mono text-[9px] sm:text-[10px] text-gray-600 uppercase">
                                                        {exp.current ? 'Active' : 'Verified'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>

                    {/* Terminal Command Line */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="mt-8 sm:mt-10 md:mt-12 lg:mt-16 pt-4 sm:pt-6 md:pt-8 border-t border-white/10"
                    >
                        <div className="font-mono text-[10px] sm:text-xs text-gray-600 flex flex-wrap items-center gap-1.5 sm:gap-2">
                            <span className="text-green-500">$</span>
                            <span className="text-cyan-400">./display_experience.sh</span>
                            <span className="hidden sm:inline">--format=timeline</span>
                            <span className="hidden sm:inline text-gray-700">|</span>
                            <span className="hidden sm:inline text-blue-400">filter</span>
                            <span className="hidden sm:inline">--stack={activeFilter.toLowerCase()}</span>
                            <span className="text-cyan-400 animate-pulse">_</span>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    )
}
