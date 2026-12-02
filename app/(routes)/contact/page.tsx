import { ContactHeroSection } from '@/components/sections/contact/contact-hero-section'
import { ContactInfoSection } from '@/components/sections/contact/contact-info-section'
import { ContactFormSection } from '@/components/sections/contact/contact-form-section'
import { PageWrapper } from '@/components/layout/page-wrapper'
import { SEOJsonLd, generateBreadcrumbSchema } from '@/components/seo/SEOJsonLd'
import { breadcrumbs } from '@/lib/utils/breadcrumbs'

export default function ContactPage() {
    return (
        <PageWrapper>
            <SEOJsonLd data={generateBreadcrumbSchema(breadcrumbs.contact)} />
            <ContactHeroSection />
            <ContactInfoSection />
            <ContactFormSection />
        </PageWrapper>
    )
}
