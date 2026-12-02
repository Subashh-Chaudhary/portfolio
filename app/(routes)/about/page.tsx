import { AboutHeroSection } from '@/components/sections/about/about-hero-section'
import { EducationSection } from '@/components/sections/about/education-section'
import { InterestsSection } from '@/components/sections/about/interests-section'
import { PageWrapper } from '@/components/layout/page-wrapper'
import { SEOJsonLd, generateBreadcrumbSchema } from '@/components/seo/SEOJsonLd'
import { breadcrumbs } from '@/lib/utils/breadcrumbs'

export default function AboutPage() {
    return (
        <PageWrapper>
            <SEOJsonLd data={generateBreadcrumbSchema(breadcrumbs.about)} />
            <AboutHeroSection />
            <EducationSection />
            <InterestsSection />
        </PageWrapper>
    )
}
