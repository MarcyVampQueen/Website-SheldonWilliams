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
    cssBookingURL,
    email,
    phone,
    address,
    mapUrl,
    footerCopyright,
    contactLogoPath,
    socialLinks[] {platform, url}
  }
`)

export const HOME_PAGE_QUERY = defineQuery(`
  *[_id == "homePage"][0] {
    ${pageFields},
    heroEyebrow,
    heroHeading,
    heroText,
    titleSplashBackgroundImage {asset, crop, hotspot},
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
    aboutImage {asset, alt, crop, hotspot},
    resetEyebrow,
    resetHeading,
    resetDescription,
    resetVideoUrl,
    resetPdfUrl,
    resetButtonText,
    resetButtonUrl,
    resetImageAlt,
    bookingEyebrow,
    bookingHeading,
    bookingText,
    bookingPrimaryButtonText,
    bookingPrimaryButtonUrl,
    bookingSecondaryButtonText,
    bookingSecondaryButtonUrl,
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
    portraitImage {asset, crop, hotspot},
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
    groupTrainingButtonText,
    sessionEyebrow,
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
    trialOfferLabel,
    trialOfferUrl,
    scheduleButtonText,
    scheduleUrl,
    scheduleEyebrow,
    scheduleHeading,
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
    nextEyebrow,
    nextText,
    nextBookingLabel,
    nextBookingUrl,
    aboutLabel,
    aboutUrl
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
    primaryCtaUrl,
    secondaryCtaLabel,
    secondaryCtaUrl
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
  *[_type == "pricingOption" && type == "personalTraining"] | order(sortOrder asc) {
    ${pricingFields}
  }
`)

export const GROUP_PRICING_OPTIONS_QUERY = defineQuery(`
  *[_type == "pricingOption" && type == "class"] | order(sortOrder asc) {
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

export const HOME_PAGE_TESTIMONIALS_QUERY = defineQuery(`
  *[_type == "testimonial" && defined(homePageQuote)] | order(sortOrder asc)[0...2] {
    homePageQuote,
    author
  }
`)
