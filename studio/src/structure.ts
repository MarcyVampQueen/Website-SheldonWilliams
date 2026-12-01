import type {StructureResolver} from 'sanity/structure'
import {singletonTypes} from '../schemaTypes'

const singletonTitles: Record<string, string> = {
  siteSettings: 'Site Settings',
  homePage: 'Home Page',
  aboutPage: 'About Sheldon',
  pricingPage: 'Pricing Page',
  classOfferingsPage: 'Class Offerings Page',
  introSessionPage: 'Intro Session Page',
  customRoutinePage: 'Custom Routine Page',
  deskDecompressPage: 'Desk Decompress Page',
  freeResource: 'Free Reset Resource',
}

export const structure: StructureResolver = (S) =>
  S.list()
    .title('The Movement Project')
    .items([
      ...singletonTypes.map((typeName) =>
        S.listItem()
          .title(singletonTitles[typeName])
          .child(S.document().schemaType(typeName).documentId(typeName)),
      ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !singletonTypes.includes(listItem.getId() ?? ''),
      ),
    ])
