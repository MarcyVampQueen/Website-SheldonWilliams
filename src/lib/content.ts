import {sanityClient} from 'sanity:client'
import {SITE_SETTINGS_QUERY} from './queries'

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
): Promise<T> {
  if (!import.meta.env.PUBLIC_SANITY_PROJECT_ID) {
    throw new Error('PUBLIC_SANITY_PROJECT_ID is required to build the Sanity-powered site.')
  }

  const document = await sanityClient.fetch<T | null>(query)
  if (document === null) {
    throw new Error(`Published Sanity content is missing: ${documentName}.`)
  }

  return document
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return fetchRequired<SiteSettings>(SITE_SETTINGS_QUERY, 'Site Settings')
}

export function paragraphs(text: string): string[] {
  return text.split('\n\n').filter((paragraph) => paragraph.length > 0)
}

export function siteUrl(path: string): string {
  const baseUrl = import.meta.env.PUBLIC_SITE_URL || 'https://themovementprojectpdx.com'
  return new URL(path, baseUrl).toString()
}
