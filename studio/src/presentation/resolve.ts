import {defineLocations, type PresentationPluginOptions} from 'sanity/presentation'

const singletonLocation = (
  fallback: string,
  href: string,
) => defineLocations({
  select: {title: 'seo.title'},
  resolve: (doc) => ({
    locations: [{title: doc?.title || fallback, href}],
  }),
})

export const resolve: PresentationPluginOptions['resolve'] = {
  locations: {
    homePage: singletonLocation('Home', '/'),
    aboutPage: singletonLocation('About Sheldon', '/bio.html'),
    pricingPage: singletonLocation('Pricing', '/pricing.html'),
    classOfferingsPage: singletonLocation('Class Offerings', '/class-offerings.html'),
    introSessionPage: singletonLocation('Intro Session', '/intro-session.html'),
    customRoutinePage: singletonLocation('Custom Routine', '/custom-routine.html'),
    deskDecompressPage: singletonLocation('Desk Decompress', '/desk-decompress.html'),
    siteSettings: defineLocations({
      select: {title: 'siteName'},
      resolve: (doc) => ({
        locations: [{title: doc?.title || 'Site settings', href: '/'}],
      }),
    }),
    testimonial: defineLocations({
      select: {title: 'author'},
      resolve: (doc) => ({
        locations: [
          {title: doc?.title || 'Testimonials', href: '/testimonials.html'},
          {title: 'Home', href: '/'},
        ],
      }),
    }),
    classOffering: defineLocations({
      select: {title: 'title'},
      resolve: (doc) => ({
        locations: [
          {title: doc?.title || 'Class offering', href: '/class-offerings.html'},
        ],
      }),
    }),
    pricingOption: defineLocations({
      select: {title: 'title'},
      resolve: (doc) => ({
        locations: [
          {title: doc?.title || 'Pricing option', href: '/pricing.html'},
          {title: 'Class offerings', href: '/class-offerings.html'},
        ],
      }),
    }),
  },
}
