import { ExperienceConsoleSection } from '@/components/sections/experience/experience-console-section'
import { PageWrapper } from '@/components/layout/page-wrapper'
import { SEOJsonLd, generateBreadcrumbSchema } from '@/components/seo/SEOJsonLd'
import { breadcrumbs } from '@/lib/utils/breadcrumbs'

export default function ExperiencePage() {
    return (
        <PageWrapper>
            <SEOJsonLd data={generateBreadcrumbSchema(breadcrumbs.experience)} />
            <ExperienceConsoleSection />
        </PageWrapper>
    )
}
