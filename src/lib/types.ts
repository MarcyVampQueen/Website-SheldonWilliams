import type {PageSeo} from './content'

export interface ContentPage extends PageSeo {}

export interface HomePage extends ContentPage {
  heroEyebrow: string
  heroHeading: string
  heroText: string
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
  aboutImageAlt: string
  bookingEyebrow: string
  bookingHeading: string
  bookingText: string
  contactEyebrow: string
  contactHeading: string
}

export interface AboutPage extends ContentPage {
  eyebrow: string
  heading: string
  intro: string
  introFollowup: string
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
  scheduleHeading: string
  scheduleUrl: string
  trialOfferLabel: string
  trialOfferUrl: string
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
  nextHeading: string
  nextText: string
  nextBookingLabel: string
  aboutLabel: string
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
  secondaryCtaLabel: string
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

export interface FreeResource {
  eyebrow: string
  heading: string
  description: string
  videoUrl: string
  pdfUrl?: string
  ctaLabel: string
  ctaUrl: string
  imageAlt: string
}

export interface ClassOffering {
  title: string
  schedule: string
  subtitle: string
  description: string
  featured: boolean
}

export interface PricingOption {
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
