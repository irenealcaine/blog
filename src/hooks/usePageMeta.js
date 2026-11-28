import { useEffect } from 'react'
import { SITE_URL, SITE_NAME, SITE_LOCALE } from '../constants/site'

function upsertMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function upsertJsonLd(id, data) {
  let el = document.getElementById(id)
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = id
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

function removeJsonLd(id) {
  const el = document.getElementById(id)
  if (el) el.remove()
}

const usePageMeta = (options = {}) => {
  const {
    title,
    description,
    path = '/',
    type = 'website',
    robots = 'index, follow',
    image,
    jsonLd
  } = options

  const jsonLdKey = JSON.stringify(jsonLd ?? null)

  useEffect(() => {
    document.title = title

    const url = `${SITE_URL}${path}`
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', robots)
    upsertCanonical(url)

    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:locale', SITE_LOCALE)
    if (image) upsertMeta('property', 'og:image', image)

    upsertMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    if (image) upsertMeta('name', 'twitter:image', image)

    removeJsonLd('page-jsonld')
    const parsed = JSON.parse(jsonLdKey)
    if (parsed) upsertJsonLd('page-jsonld', parsed)
  }, [title, description, path, type, robots, image, jsonLdKey])
}

export default usePageMeta