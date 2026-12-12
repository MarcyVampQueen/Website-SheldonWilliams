import {SITE_SETTINGS_QUERY} from './queries'
import {fetchContent} from './sanity-preview'

export interface SiteSettings {
  siteName: string
  logoPath: string
  logoAlt: string
  cssBookingURL: string
  email: string
  phone: string
  address: string
  mapUrl: string
  footerCopyright: string
  contactLogoPath: string
  socialLinks: {platform: string; url: string}[]
}

export interface PageSeo {
  seoTitle: string
  seoDescription: string
  noIndex: boolean
}

export async function fetchRequired<T>(
  query: string,
  documentName: string,
  draftMode = false,
): Promise<T> {
  if (!import.meta.env.PUBLIC_SANITY_PROJECT_ID) {
    throw new Error('PUBLIC_SANITY_PROJECT_ID is required to build the Sanity-powered site.')
  }

  const document = await fetchContent<T | null>(query, draftMode)
  if (document === null) {
    throw new Error(`Published Sanity content is missing: ${documentName}.`)
  }

  return document
}

export async function getSiteSettings(draftMode = false): Promise<SiteSettings> {
  return fetchRequired<SiteSettings>(SITE_SETTINGS_QUERY, 'Site Settings', draftMode)
}

export function paragraphs(text: string): string[] {
  return text.split('\n\n').filter((paragraph) => paragraph.length > 0)
}

export function siteUrl(path: string): string {
  const baseUrl = import.meta.env.PUBLIC_SITE_URL || 'https://themovementprojectpdx.com'
  return new URL(path, baseUrl).toString()
}
