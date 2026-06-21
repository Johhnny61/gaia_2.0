import { z } from 'zod'

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']
const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'heic', 'heif']

function isValidImageFile(file: File): boolean {
  if (ALLOWED_IMAGE_TYPES.includes(file.type)) return true
  const ext = file.name.split('.').pop()?.toLowerCase()
  return ext ? ALLOWED_EXTENSIONS.includes(ext) : false
}

export const orderFormSchema = z.object({
  description: z
    .string()
    .min(10, 'Опишите модель подробнее (минимум 10 символов)'),
  photo: z
    .custom<File>(
      (val) => val instanceof File && val.size > 0,
      'Прикрепите фото модели',
    )
    .refine((file) => file.size <= 10 * 1024 * 1024, 'Размер файла не должен превышать 10 МБ')
    .refine(isValidImageFile, 'Допустимые форматы: JPG, PNG, WEBP'),
  name: z.string().min(2, 'Укажите ваше имя'),
  contactMethod: z.enum(['whatsapp', 'telegram', 'phone'], {
    message: 'Выберите способ связи',
  }),
  contactDetails: z.string().min(3, 'Укажите контактные данные'),
})

export type OrderFormSchema = z.infer<typeof orderFormSchema>
