import express, { Request, Response } from 'express'
import multer from 'multer'
import FormData from 'form-data'
import fetch from 'node-fetch'

const app = express()
const PORT = process.env.PORT || 3001

// Middleware for parsing JSON
app.use(express.json())

// Configure multer for file uploads (stored in memory)
const upload = multer({ storage: multer.memoryStorage() })

app.post('/api/orders', upload.single('photo'), async (req: Request, res: Response) => {
  try {
    const { description, productName, name, contactMethod, contactDetails } = req.body
    const photo = req.file

    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID

    if (!botToken || !chatId) {
      return res.status(500).json({ error: 'Telegram credentials not configured' })
    }

    // Format message - include productName if provided, otherwise use description
    const productInfo = productName ? `📦 <b>Продукт:</b> ${productName}` : `📝 <b>Описание:</b> ${description}`

    const message = `
🆕 <b>Новый заказ</b>

${productInfo}
👤 <b>Имя:</b> ${name}
📞 <b>Способ связи:</b> ${contactMethod}
📱 <b>Контакты:</b> ${contactDetails}
    `.trim()

    // Send text message
    const textResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: 'HTML',
        }),
      }
    )

    if (!textResponse.ok) {
      const error = await textResponse.text()
      console.error('Telegram API error:', error)
      return res.status(500).json({ error: 'Failed to send message to Telegram' })
    }

    // Send photo if provided
    if (photo) {
      const formData = new FormData()
      formData.append('chat_id', chatId)
      formData.append('photo', photo.buffer, {
        filename: photo.originalname,
        contentType: photo.mimetype,
      })
      formData.append('caption', 'Фото модели')

      const photoResponse = await fetch(
        `https://api.telegram.org/bot${botToken}/sendPhoto`,
        {
          method: 'POST',
          body: formData,
        }
      )

      if (!photoResponse.ok) {
        const error = await photoResponse.text()
        console.error('Telegram photo error:', error)
        // Don't fail the whole request if photo fails
      }
    }

    res.json({ success: true })
  } catch (error) {
    console.error('Order submission error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
