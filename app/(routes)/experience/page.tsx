import { ExperienceHeroSection } from '@/components/sections/experience/experience-hero-section'
import { ExperienceTimelineSection } from '@/components/sections/experience/experience-timeline-section'
import { PageWrapper } from '@/components/layout/page-wrapper'
import { SEOJsonLd, generateBreadcrumbSchema } from '@/components/seo/SEOJsonLd'
import { breadcrumbs } from '@/lib/utils/breadcrumbs'

export default function ExperiencePage() {
    return (
        <PageWrapper>
            <SEOJsonLd data={generateBreadcrumbSchema(breadcrumbs.experience)} />
            <ExperienceHeroSection />
            <ExperienceTimelineSection />
        </PageWrapper>
    )
}
