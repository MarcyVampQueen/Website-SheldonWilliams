import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {createClient} from '@sanity/client'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'
const token = process.env.SANITY_API_TOKEN

if (!projectId || !token) {
  throw new Error('Set SANITY_STUDIO_PROJECT_ID and SANITY_API_TOKEN before seeding content.')
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2025-02-19',
  token,
  useCdn: false,
})

const seedDocuments = JSON.parse(
  await readFile(new URL('../initial-content.json', import.meta.url), 'utf8'),
)

function prepareContent(value) {
  if (Array.isArray(value)) {
    return value.map((item, index) => {
      const prepared = prepareContent(item)
      if (prepared && typeof prepared === 'object' && !Array.isArray(prepared)) {
        const key = createHash('sha1')
          .update(`${index}:${JSON.stringify(prepared)}`)
          .digest('hex')
          .slice(0, 12)
        return {_key: key, _type: 'object', ...prepared}
      }
      return prepared
    })
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        key === 'seo' && item && typeof item === 'object'
          ? {_type: 'seoFields', ...prepareContent(item)}
          : prepareContent(item),
      ]),
    )
  }

  return value
}

for (const document of seedDocuments) {
  if (document._id) {
    const {_id, _type, ...fields} = document
    await client.createIfNotExists({_id, _type})
    await client.patch(_id).set(prepareContent(fields)).commit()
    console.log(`Seeded singleton: ${document._type}`)
    continue
  }

  const slug = document.slug
  if (!slug) {
    throw new Error(`Seed document ${document._type} must have a slug for repeatable import.`)
  }

  const existingId = await client.fetch(
    '*[_type == $type && slug.current == $slug][0]._id',
    {type: document._type, slug},
  )
  const {_type, ...fields} = document
  const content = {
    ...prepareContent(fields),
    slug: {_type: 'slug', current: slug},
  }

  if (existingId) {
    await client.patch(existingId).set(content).commit()
    console.log(`Updated ${document._type}: ${slug}`)
  } else {
    await client.create({_type, ...content})
    console.log(`Created ${document._type}: ${slug}`)
  }
}
