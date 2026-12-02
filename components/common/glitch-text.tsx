'use client'

interface GlitchTextProps {
    text: string
    primaryClass?: string
    secondaryClass?: string
}

/**
 * Decorative chromatic glitch hover text.
 */
export function GlitchText({
    text,
    primaryClass = 'text-blue-500',
    secondaryClass = 'text-purple-500',
}: GlitchTextProps) {
    return (
        <span className="relative inline-block group/glitch">
            <span className="relative z-10">{text}</span>
            <span
                aria-hidden="true"
                className={`absolute top-0 left-0 -z-10 opacity-0 group-hover/glitch:opacity-70 group-hover/glitch:animate-glitch-1 ${primaryClass}`}
            >
                {text}
            </span>
            <span
                aria-hidden="true"
                className={`absolute top-0 left-0 -z-10 opacity-0 group-hover/glitch:opacity-70 group-hover/glitch:animate-glitch-2 ${secondaryClass}`}
            >
                {text}
            </span>
        </span>
    )
}
