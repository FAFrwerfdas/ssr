export function usePageSeo(options: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
}) {
  const config = useRuntimeConfig()
  const siteUrl = config.public.siteUrl || 'http://localhost:3000'
  const canonicalUrl = `${siteUrl}${options.path}`

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogType: options.type || 'website',
    ogUrl: canonicalUrl,
    ogSiteName: 'WorkFlow Helpdesk',
    twitterCard: 'summary_large_image',
  })

  useHead({
    link: [
      { rel: 'canonical', href: canonicalUrl },
    ],
  })
}
