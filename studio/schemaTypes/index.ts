import {aboutPage} from './documents/about-page'
import {classOffering} from './documents/class-offering'
import {classOfferingsPage} from './documents/class-offerings-page'
import {customRoutinePage} from './documents/custom-routine-page'
import {deskDecompressPage} from './documents/desk-decompress-page'
import {homePage} from './documents/home-page'
import {introSessionPage} from './documents/intro-session-page'
import {pricingOption} from './documents/pricing-option'
import {pricingPage} from './documents/pricing-page'
import {siteSettings} from './documents/site-settings'
import {testimonial} from './documents/testimonial'
import {seoFields} from './objects/seo-fields'

export const singletonTypes = [
  'siteSettings',
  'homePage',
  'aboutPage',
  'pricingPage',
  'classOfferingsPage',
  'introSessionPage',
  'customRoutinePage',
  'deskDecompressPage',
]

export const schemaTypes = [
  seoFields,
  siteSettings,
  homePage,
  aboutPage,
  pricingPage,
  classOfferingsPage,
  introSessionPage,
  customRoutinePage,
  deskDecompressPage,
  classOffering,
  pricingOption,
  testimonial,
]
