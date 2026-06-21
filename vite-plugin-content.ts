import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

function parseEnvLike(raw: string): Record<string, string> {
  const vars: Record<string, string> = {}

  for (const line of raw.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    const eq = trimmed.indexOf('=')
    if (eq === -1) continue

    const key = trimmed.slice(0, eq).trim()
    let value = trimmed.slice(eq + 1).trim()

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    vars[key] = value
  }

  return vars
}

function parsePairs(raw: string): { id: string; label: string }[] {
  return raw.split(',').map((part) => {
    const [id, label] = part.split(':')
    return { id: id.trim(), label: label.trim() }
  })
}

function parseSections(raw: string) {
  return raw.split(',').map((part) => {
    const [id, theme, zIndex] = part.split(':')
    return { id: id.trim(), theme: theme.trim(), zIndex: Number(zIndex) }
  })
}

function parseContactOptions(raw: string) {
  return raw.split(',').map((part) => {
    const [value, label] = part.split(':')
    return { value: value.trim(), label: label.trim() }
  })
}

function buildContent(vars: Record<string, string>) {
  const aboutTitleLines = vars.ABOUT_TITLE.split('|')
  const aboutParagraphs = vars.ABOUT_TEXT.split('||')

  return {
    site: {
      name: vars.SITE_NAME,
      title: vars.SITE_TITLE,
      description: vars.SITE_DESCRIPTION,
      since: vars.SITE_SINCE,
      tagline: vars.SITE_TAGLINE,
      scrollHint: vars.SITE_SCROLL_HINT,
    },
    contacts: {
      phone: vars.CONTACT_PHONE,
      phoneRaw: vars.CONTACT_PHONE_RAW,
      email: vars.CONTACT_EMAIL,
      whatsapp: vars.CONTACT_WHATSAPP,
      socialUrl: vars.CONTACT_SOCIAL_URL,
      location: vars.CONTACT_LOCATION,
    },
    navigation: parsePairs(vars.NAV_ITEMS),
    sections: parseSections(vars.SECTIONS),
    hero: {
      image: vars.HERO_IMAGE,
      imageAlt: vars.HERO_IMAGE_ALT,
      primaryCta: vars.HERO_CTA_PRIMARY,
      secondaryCta: vars.HERO_CTA_SECONDARY,
    },
    about: {
      label: vars.ABOUT_LABEL,
      image: vars.ABOUT_IMAGE,
      imageAlt: vars.ABOUT_IMAGE_ALT,
      titleLines: aboutTitleLines,
      titleItalicIndex: Number(vars.ABOUT_TITLE_ITALIC_INDEX),
      paragraphs: aboutParagraphs,
    },
    catalog: {
      label: vars.CATALOG_LABEL,
      swipeHint: vars.CATALOG_HINT ?? vars.CATALOG_SWIPE_HINT,
      detailBackLabel: vars.CATALOG_BACK_LABEL,
      minOrderLabel: vars.CATALOG_MIN_ORDER_LABEL,
      orderCta: vars.CATALOG_ORDER_CTA,
      orderMessagePrefix: vars.CATALOG_ORDER_PREFIX,
      items: JSON.parse(vars.CATALOG_ITEMS),
    },
    order: {
      label: vars.ORDER_LABEL,
      image: vars.ORDER_IMAGE,
      imageAlt: vars.ORDER_IMAGE_ALT,
      title: vars.ORDER_TITLE,
      subtitle: vars.ORDER_SUBTITLE,
      fields: {
        description: {
          label: vars.ORDER_FIELD_DESCRIPTION_LABEL,
          placeholder: vars.ORDER_FIELD_DESCRIPTION_PLACEHOLDER,
        },
        photo: {
          label: vars.ORDER_FIELD_PHOTO_LABEL,
          dropzone: vars.ORDER_FIELD_PHOTO_DROPZONE,
          hint: vars.ORDER_FIELD_PHOTO_HINT,
        },
        name: {
          label: vars.ORDER_FIELD_NAME_LABEL,
          placeholder: vars.ORDER_FIELD_NAME_PLACEHOLDER,
        },
        contactMethod: { label: vars.ORDER_FIELD_CONTACT_METHOD_LABEL },
        contactDetails: {
          label: vars.ORDER_FIELD_CONTACT_DETAILS_LABEL,
          placeholder: vars.ORDER_FIELD_CONTACT_DETAILS_PLACEHOLDER,
        },
      },
      contactOptions: parseContactOptions(vars.ORDER_CONTACT_OPTIONS),
      submit: vars.ORDER_SUBMIT,
      submitting: vars.ORDER_SUBMITTING,
      success: vars.ORDER_SUCCESS,
      error: vars.ORDER_ERROR,
    },
    process: {
      label: vars.PROCESS_LABEL,
      image: vars.PROCESS_IMAGE,
      imageAlt: vars.PROCESS_IMAGE_ALT,
      title: vars.PROCESS_TITLE,
      intro: vars.PROCESS_INTRO,
      steps: JSON.parse(vars.PROCESS_STEPS),
    },
    footer: {
      image: vars.FOOTER_IMAGE,
      contactLabel: vars.FOOTER_CONTACT_LABEL,
      copyright: vars.FOOTER_COPYRIGHT,
      privacy: vars.FOOTER_PRIVACY,
    },
  }
}

export function contentPlugin(): Plugin {
  const virtualId = 'virtual:site-content'
  const resolvedId = '\0' + virtualId

  return {
    name: 'gaia-content',
    resolveId(id) {
      if (id === virtualId) return resolvedId
    },
    load(id) {
      if (id !== resolvedId) return

      const contentPath = path.resolve(process.cwd(), '.content')
      const raw = fs.readFileSync(contentPath, 'utf-8')
      const vars = parseEnvLike(raw)
      const content = buildContent(vars)

      return `export default ${JSON.stringify(content, null, 2)}`
    },
  }
}
