import {defineQuery} from 'groq'

const pageFields = `
  "seoTitle": seo.title,
  "seoDescription": seo.description,
  "noIndex": coalesce(seo.noIndex, false)
`

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_id == "siteSettings"][0] {
    siteName,
    logoPath,
    logoAlt,
    bookingUrl,
    bookingLabel,
    email,
    phone,
    address,
    mapUrl,
    footerCopyright,
    contactLogoPath
  }
`)

export const HOME_PAGE_QUERY = defineQuery(`
  *[_id == "homePage"][0] {
    ${pageFields},
    heroEyebrow,
    heroHeading,
    heroText,
    heroPrimaryLabel,
    heroSecondaryLabel,
    servicesEyebrow,
    servicesHeading,
    servicesIntroOne,
    servicesIntroTwo,
    serviceCards[] {title, body, ctaLabel, href, accent},
    pricingEyebrow,
    pricingHeading,
    pricingSessionName,
    pricingText,
    pricingFollowup,
    pricingPrimaryLabel,
    pricingPrimaryHref,
    pricingSecondaryLabel,
    pricingSecondaryHref,
    aboutEyebrow,
    aboutHeading,
    aboutText,
    aboutImageAlt,
    bookingEyebrow,
    bookingHeading,
    bookingText,
    contactEyebrow,
    contactHeading
  }
`)

export const ABOUT_PAGE_QUERY = defineQuery(`
  *[_id == "aboutPage"][0] {
    ${pageFields},
    eyebrow,
    heading,
    intro,
    introFollowup,
    portraitAlt,
    storyHeading,
    storyBody,
    credentialsHeading,
    credentialsIntro,
    experienceAreas[] {title, body},
    philosophyHeading,
    principles[] {title, body},
    closingHeading,
    closingText,
    signoff,
    ctaLabel,
    ctaUrl
  }
`)

export const PRICING_PAGE_QUERY = defineQuery(`
  *[_id == "pricingPage"][0] {
    ${pageFields},
    eyebrow,
    heading,
    packageNote,
    sessionHeading,
    sessionText,
    sessionPoints,
    bookingLabel,
    bookingUrl
  }
`)

export const CLASS_OFFERINGS_PAGE_QUERY = defineQuery(`
  *[_id == "classOfferingsPage"][0] {
    ${pageFields},
    eyebrow,
    heading,
    subtitle,
    intro,
    scheduleHeading,
    scheduleUrl,
    trialOfferLabel,
    trialOfferUrl,
    locationLabel,
    locationUrl,
    packsHeading,
    packNote
  }
`)

export const INTRO_SESSION_PAGE_QUERY = defineQuery(`
  *[_id == "introSessionPage"][0] {
    ${pageFields},
    eyebrow,
    heading,
    sessionName,
    intro,
    bookingLabel,
    bookingUrl,
    intakeHeading,
    intakeIntro,
    intakePoints[] {title, body},
    assessmentNote,
    nextHeading,
    nextText,
    nextBookingLabel,
    aboutLabel
  }
`)

export const CUSTOM_ROUTINE_PAGE_QUERY = defineQuery(`
  *[_id == "customRoutinePage"][0] {
    ${pageFields},
    eyebrow,
    heading,
    intro,
    includesLabel,
    includesHeading,
    includes,
    fitLabel,
    fitHeading,
    fitBody,
    fitBodySecond,
    closingLabel,
    closingHeading,
    closingText,
    primaryCtaLabel,
    secondaryCtaLabel
  }
`)

export const DESK_DECOMPRESS_PAGE_QUERY = defineQuery(`
  *[_id == "deskDecompressPage"][0] {
    ${pageFields},
    eyebrow,
    heading,
    intro,
    videoNote,
    videoAlt,
    videoUrl,
    sectionEyebrow,
    sectionHeading,
    sectionText,
    watchLabel,
    purchaseLabel,
    closingLabel,
    closingHeading,
    closingText,
    priceText,
    primaryCtaLabel,
    secondaryCtaLabel
  }
`)

export const FREE_RESOURCE_QUERY = defineQuery(`
  *[_id == "freeResource"][0] {
    eyebrow,
    heading,
    description,
    videoUrl,
    pdfUrl,
    ctaLabel,
    ctaUrl,
    imageAlt
  }
`)

export const CLASS_OFFERINGS_QUERY = defineQuery(`
  *[_type == "classOffering"] | order(sortOrder asc) {
    title,
    schedule,
    subtitle,
    description,
    featured
  }
`)

const pricingFields = `
    title,
    displayLabel,
    price,
    priceNote,
    description,
    bestFor,
    promoLabel,
    ctaLabel,
    ctaUrl,
    featured
`

export const PERSONAL_PRICING_OPTIONS_QUERY = defineQuery(`
  *[_type == "pricingOption" && category == "personalTraining"] | order(sortOrder asc) {
    ${pricingFields}
  }
`)

export const GROUP_PRICING_OPTIONS_QUERY = defineQuery(`
  *[_type == "pricingOption" && category == "groupClasses"] | order(sortOrder asc) {
    ${pricingFields}
  }
`)

export const TESTIMONIALS_QUERY = defineQuery(`
  *[_type == "testimonial"] | order(sortOrder asc) {
    quote,
    author,
    relationship
  }
`)
