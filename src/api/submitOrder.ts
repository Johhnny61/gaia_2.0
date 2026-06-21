const TELEGRAM_BASE = import.meta.env.VITE_TELEGRAM_API_BASE ?? '/telegram'
const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN
const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID

export interface SubmitOrderPayload {
  description: string
  name: string
  contactMethod: string
  contactDetails: string
  photo: File
}

export interface SubmitOrderResult {
  success: boolean
  error?: string
}

interface TelegramResponse {
  ok: boolean
  description?: string
}

const CONTACT_LABELS: Record<string, string> = {
  whatsapp: 'WhatsApp',
  telegram: 'Telegram',
  phone: 'Телефон',
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function buildCaption(data: SubmitOrderPayload): string {
  return [
    '<b>Новая заявка Gaia Design</b>',
    '',
    `<b>Имя:</b> ${escapeHtml(data.name)}`,
    `<b>Описание:</b> ${escapeHtml(data.description)}`,
    `<b>Связь:</b> ${CONTACT_LABELS[data.contactMethod] ?? data.contactMethod}`,
    `<b>Контакт:</b> ${escapeHtml(data.contactDetails)}`,
  ].join('\n')
}

/**
 * Отправка заявки напрямую в Telegram Bot API с фронтенда.
 * В dev/prod запрос идёт на same-origin `/telegram` (прокси в vite / vercel.json).
 */
export async function submitOrder(data: SubmitOrderPayload): Promise<SubmitOrderResult> {
  if (!BOT_TOKEN || !CHAT_ID) {
    return {
      success: false,
      error: 'Не настроены VITE_TELEGRAM_BOT_TOKEN и VITE_TELEGRAM_CHAT_ID в .env',
    }
  }

  const formData = new FormData()
  formData.append('chat_id', CHAT_ID)
  formData.append('caption', buildCaption(data))
  formData.append('parse_mode', 'HTML')
  formData.append('photo', data.photo, data.photo.name)

  try {
    const response = await fetch(`${TELEGRAM_BASE}/bot${BOT_TOKEN}/sendPhoto`, {
      method: 'POST',
      body: formData,
    })

    const result = (await response.json()) as TelegramResponse

    if (!result.ok) {
      return { success: false, error: result.description ?? 'Ошибка Telegram API' }
    }

    return { success: true }
  } catch {
    return { success: false, error: 'Не удалось отправить заявку. Проверьте подключение.' }
  }
}
