import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import multer from 'multer'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.env') })

const app = express()
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } })
const PORT = Number(process.env.API_PORT) || 3001

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID

app.use(cors({ origin: true }))
app.use(express.json())

interface TelegramResponse {
  ok: boolean
  description?: string
}

async function sendTelegramMessage(text: string): Promise<void> {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    throw new Error('TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID must be set in .env')
  }

  const response = await fetch(
    `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text,
        parse_mode: 'HTML',
      }),
    },
  )

  const data = (await response.json()) as TelegramResponse
  if (!data.ok) {
    throw new Error(data.description ?? 'Telegram sendMessage failed')
  }
}

async function sendTelegramPhoto(buffer: Buffer, caption: string, filename: string): Promise<void> {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    throw new Error('TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID must be set in .env')
  }

  const formData = new FormData()
  formData.append('chat_id', TELEGRAM_CHAT_ID)
  formData.append('caption', caption)
  formData.append('photo', new Blob([buffer]), filename)

  const response = await fetch(
    `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendPhoto`,
    { method: 'POST', body: formData },
  )

  const data = (await response.json()) as TelegramResponse
  if (!data.ok) {
    throw new Error(data.description ?? 'Telegram sendPhoto failed')
  }
}

const contactLabels: Record<string, string> = {
  whatsapp: 'WhatsApp',
  telegram: 'Telegram',
  phone: 'Телефон',
}

app.post('/api/order', upload.single('photo'), async (req, res) => {
  try {
    const { description, name, contactMethod, contactDetails } = req.body as Record<string, string>

    if (!description || !name || !contactMethod || !contactDetails) {
      res.status(400).json({ error: 'All fields are required' })
      return
    }

    const message = [
      '<b>Новая заявка Gaia Design</b>',
      '',
      `<b>Имя:</b> ${escapeHtml(name)}`,
      `<b>Описание:</b> ${escapeHtml(description)}`,
      `<b>Связь:</b> ${contactLabels[contactMethod] ?? contactMethod}`,
      `<b>Контакт:</b> ${escapeHtml(contactDetails)}`,
    ].join('\n')

    if (req.file) {
      await sendTelegramPhoto(req.file.buffer, message, req.file.originalname)
    } else {
      await sendTelegramMessage(message)
    }

    res.json({ success: true })
  } catch (error) {
    console.error('[API] Order submission error:', error)
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
})

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

app.listen(PORT, () => {
  console.log(`[API] Server running on http://localhost:${PORT}`)
})
