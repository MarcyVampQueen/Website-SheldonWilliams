import type {PageSeo} from './content'

export interface ContentPage extends PageSeo {}

export interface HomePage extends ContentPage {
  heroEyebrow: string
  heroHeading: string
  heroText: string
  titleSplashBackgroundImage: {
    asset: {_ref: string; _type: 'reference'} | null
    crop?: {top?: number; bottom?: number; left?: number; right?: number} | null
    hotspot?: {x?: number; y?: number; width?: number; height?: number} | null
  } | null
  heroPrimaryLabel: string
  heroSecondaryLabel: string
  servicesEyebrow: string
  servicesHeading: string
  servicesIntroOne: string
  servicesIntroTwo: string
  serviceCards: {title: string; body: string; ctaLabel: string; href: string; accent: boolean}[]
  pricingEyebrow: string
  pricingHeading: string
  pricingSessionName: string
  pricingText: string
  pricingFollowup: string
  pricingPrimaryLabel: string
  pricingPrimaryHref: string
  pricingSecondaryLabel: string
  pricingSecondaryHref: string
  aboutEyebrow: string
  aboutHeading: string
  aboutText: string
  aboutImage: {
    asset: {_ref: string; _type: 'reference'} | null
    alt: string
    crop?: {top?: number; bottom?: number; left?: number; right?: number} | null
    hotspot?: {x?: number; y?: number; width?: number; height?: number} | null
  } | null
  resetEyebrow: string
  resetHeading: string
  resetDescription: string
  resetVideoUrl: string
  resetPdfUrl: string | null
  resetButtonText: string
  resetButtonUrl: string
  resetImageAlt: string
  bookingEyebrow: string
  bookingHeading: string
  bookingText: string
  bookingPrimaryButtonText: string
  bookingPrimaryButtonUrl: string
  bookingSecondaryButtonText: string
  bookingSecondaryButtonUrl: string
  contactEyebrow: string
  contactHeading: string
}

export interface AboutPage extends ContentPage {
  eyebrow: string
  heading: string
  intro: string
  introFollowup: string
  portraitImage: {
    asset: {_ref: string; _type: 'reference'} | null
    crop?: {top?: number; bottom?: number; left?: number; right?: number} | null
    hotspot?: {x?: number; y?: number; width?: number; height?: number} | null
  } | null
  portraitAlt: string
  storyHeading: string
  storyBody: string
  credentialsHeading: string
  credentialsIntro: string
  experienceAreas: {title: string; body: string}[]
  philosophyHeading: string
  principles: {title: string; body: string}[]
  closingHeading: string
  closingText: string
  signoff: string
  ctaLabel: string
  ctaUrl: string
}

export interface PricingPage extends ContentPage {
  eyebrow: string
  heading: string
  packageNote: string
  groupTrainingButtonText: string
  sessionEyebrow: string
  sessionHeading: string
  sessionText: string
  sessionPoints: string[]
  bookingLabel: string
  bookingUrl: string
}

export interface ClassOfferingsPage extends ContentPage {
  eyebrow: string
  heading: string
  subtitle: string
  intro: string
  trialOfferLabel: string
  trialOfferUrl: string
  scheduleButtonText: string
  scheduleUrl: string
  scheduleEyebrow: string
  scheduleHeading: string
  locationLabel: string
  locationUrl: string
  packsHeading: string
  packNote: string
}

export interface IntroSessionPage extends ContentPage {
  eyebrow: string
  heading: string
  sessionName: string
  intro: string
  bookingLabel: string
  bookingUrl: string
  intakeHeading: string
  intakeIntro: string
  intakePoints: {title: string; body: string}[]
  assessmentNote: string
  nextEyebrow: string
  nextHeading: string
  nextText: string
  nextBookingLabel: string
  nextBookingUrl: string
  aboutLabel: string
  aboutUrl: string
}

export interface CustomRoutinePage extends ContentPage {
  eyebrow: string
  heading: string
  intro: string
  includesLabel: string
  includesHeading: string
  includes: string[]
  fitLabel: string
  fitHeading: string
  fitBody: string
  fitBodySecond: string
  closingLabel: string
  closingHeading: string
  closingText: string
  primaryCtaLabel: string
  primaryCtaUrl: string
  secondaryCtaLabel: string
  secondaryCtaUrl: string
}

export interface DeskDecompressPage extends ContentPage {
  eyebrow: string
  heading: string
  intro: string
  videoNote: string
  videoAlt: string
  videoUrl: string
  sectionEyebrow: string
  sectionHeading: string
  sectionText: string
  watchLabel: string
  purchaseLabel: string
  closingLabel: string
  closingHeading: string
  closingText: string
  priceText: string
  primaryCtaLabel: string
  secondaryCtaLabel: string
}

export interface ClassOffering {
  title: string
  schedule: string
  subtitle: string
  description: string
  featured: boolean
}

export interface PricingOption {
  type: 'class' | 'personalTraining' | 'programDesign'
  title: string
  displayLabel: string
  price: string
  priceNote?: string
  description: string
  bestFor?: string
  promoLabel?: string
  ctaLabel: string
  ctaUrl: string
  featured: boolean
}

export interface Testimonial {
  quote: string
  author: string
  relationship?: string
}

export interface HomePageTestimonial {
  homePageQuote: string
  author: string
}
