import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { projects, getProjectBySlug } from '@/data/projects'
import { seo } from '@/data/seo'
import { SEOJsonLd, generateBreadcrumbSchema, generateCreativeWorkSchema } from '@/components/seo/SEOJsonLd'
import { ProjectDetailView } from '@/components/sections/work/project-detail-view'

interface PageProps {
    params: {
        slug: string
    }
}

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }))
}

export function generateMetadata({ params }: PageProps): Metadata {
    const project = getProjectBySlug(params.slug)

    if (!project) {
        return {
            title: 'Project Not Found',
        }
    }

    const pageUrl = `${seo.siteUrl}/work/${project.slug}`
    const imageUrl = project.thumbnail ? `${seo.siteUrl}${project.thumbnail}` : `${seo.siteUrl}${seo.ogImage}`

    return {
        title: project.title,
        description: project.description,
        keywords: [...seo.defaultKeywords, ...project.tags, ...project.technologies],
        alternates: {
            canonical: pageUrl,
        },
        openGraph: {
            title: project.title,
            description: project.description,
            url: pageUrl,
            siteName: seo.siteName,
            type: 'article',
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: project.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: project.title,
            description: project.description,
            images: [imageUrl],
            creator: seo.author.twitter,
        },
    }
}

export default function ProjectDetailsPage({ params }: PageProps) {
    const project = getProjectBySlug(params.slug)

    if (!project) {
        notFound()
    }

    const pageUrl = `${seo.siteUrl}/work/${project.slug}`

    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: seo.siteUrl },
        { name: 'Work', url: `${seo.siteUrl}/work` },
        { name: project.title, url: pageUrl },
    ])

    const creativeWorkSchema = generateCreativeWorkSchema({
        name: project.title,
        url: pageUrl,
        description: project.description,
        image: project.thumbnail ? `${seo.siteUrl}${project.thumbnail}` : undefined,
        author: seo.author.name,
        datePublished: project.completedAt,
    })

    return (
        <>
            <SEOJsonLd data={breadcrumbSchema} />
            <SEOJsonLd data={creativeWorkSchema} />
            <ProjectDetailView project={project} />
        </>
    )
}
