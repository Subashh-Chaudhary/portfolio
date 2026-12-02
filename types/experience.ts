export interface ExperienceRelatedProject {
    title: string
    slug: string
}

export interface ExperienceRole {
    id: string
    position: string
    locationType?: 'remote' | 'hybrid' | 'onsite'
    startDate: string
    endDate?: string
    current: boolean
    promoted?: boolean
    scopeDelta?: string
    description: string
    responsibilities: string[]
    achievements: string[]
    technologies?: string[]
}

export interface Experience {
    id: string
    company: string
    position: string
    location: string
    locationType: 'remote' | 'hybrid' | 'onsite'
    startDate: string
    endDate?: string
    current: boolean
    description: string
    responsibilities: string[]
    achievements: string[]
    technologies: string[]
    impactHighlights?: string[]
    architectureFlow?: string[]
    relatedProjects?: ExperienceRelatedProject[]
    companyLogo?: string
    companyUrl?: string
    roles?: ExperienceRole[]
}
