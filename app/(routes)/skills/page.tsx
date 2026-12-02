import { SkillsHeroSection } from '@/components/sections/skills/skills-hero-section'
import { SkillsShowcaseSection } from '@/components/sections/skills/skills-showcase-section'
import { PageWrapper } from '@/components/layout/page-wrapper'
import { SEOJsonLd, generateBreadcrumbSchema } from '@/components/seo/SEOJsonLd'
import { breadcrumbs } from '@/lib/utils/breadcrumbs'

export default function SkillsPage() {
    return (
        <PageWrapper>
            <SEOJsonLd data={generateBreadcrumbSchema(breadcrumbs.skills)} />
            <SkillsHeroSection />
            <SkillsShowcaseSection />
        </PageWrapper>
    )
}
