import { WorkHeroSection } from '@/components/sections/work/work-hero-section'
import { FeaturedWorkSection } from '@/components/sections/work/featured-work-section'
import { PageWrapper } from '@/components/layout/page-wrapper'
import { SEOJsonLd, generateBreadcrumbSchema } from '@/components/seo/SEOJsonLd'
import { breadcrumbs } from '@/lib/utils/breadcrumbs'

export default function WorkPage() {
    return (
        <PageWrapper>
            <SEOJsonLd data={generateBreadcrumbSchema(breadcrumbs.work)} />
            <WorkHeroSection />
            <FeaturedWorkSection />
        </PageWrapper>
    )
}
