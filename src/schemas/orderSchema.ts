import { z } from 'zod'

export const orderFormSchema = z.object({
  description: z
    .string()
    .min(10, 'Опишите модель подробнее (минимум 10 символов)'),
  photo: z
    .custom<FileList>(
      (val) => val instanceof FileList && val.length > 0,
      'Прикрепите фото модели',
    )
    .refine(
      (files) => files[0]?.size <= 10 * 1024 * 1024,
      'Размер файла не должен превышать 10 МБ',
    )
    .refine(
      (files) =>
        ['image/jpeg', 'image/png', 'image/webp', 'image/heic'].includes(
          files[0]?.type ?? '',
        ),
      'Допустимые форматы: JPG, PNG, WEBP',
    ),
  name: z.string().min(2, 'Укажите ваше имя'),
  contactMethod: z.enum(['whatsapp', 'telegram', 'phone'], {
    message: 'Выберите способ связи',
  }),
  contactDetails: z.string().min(3, 'Укажите контактные данные'),
})

export type OrderFormSchema = z.infer<typeof orderFormSchema>
