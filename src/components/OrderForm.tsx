import { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Upload, X, Loader2 } from 'lucide-react'
import { orderFormSchema, type OrderFormSchema } from '../schemas/orderSchema'
import { SectionWrapper } from './SectionWrapper'
import type { ContactMethod, SectionProps } from '../types'

const CONTACT_OPTIONS: { value: ContactMethod; label: string }[] = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'telegram', label: 'Telegram' },
  { value: 'phone', label: 'Телефон' },
]

const FORM_IMAGE = '/images/sections/form.jpg'

export function OrderForm({ id, zIndex }: SectionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<OrderFormSchema>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      description: '',
      name: '',
      contactMethod: undefined,
      contactDetails: '',
    },
  })

  const selectedMethod = watch('contactMethod')

  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files
      if (files && files.length > 0) {
        setValue('photo', files, { shouldValidate: true })
        setPreviewUrl(URL.createObjectURL(files[0]))
      }
    },
    [setValue],
  )

  const clearPhoto = useCallback(() => {
    setValue('photo', new DataTransfer().files, { shouldValidate: true })
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(null)
  }, [setValue, previewUrl])

  const onSubmit = async (data: OrderFormSchema) => {
    setIsSubmitting(true)

    try {
      const formData = new FormData()
      formData.append('description', data.description)
      formData.append('name', data.name)
      formData.append('contactMethod', data.contactMethod)
      formData.append('contactDetails', data.contactDetails)
      formData.append('photo', data.photo[0])

      const response = await fetch('http://localhost:3001/api/orders', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Submit failed')
      }

      setSubmitSuccess(true)
      reset()
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      setPreviewUrl(null)

      setTimeout(() => setSubmitSuccess(false), 4000)
    } catch (error) {
      console.error('[Gaia Design] Order submission failed:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <SectionWrapper id={id} zIndex={zIndex} className="bg-gaia-gray-100">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={FORM_IMAGE}
          alt="Ткани и материалы Gaia Design"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div
        data-scroll-lock-ignore
        className="relative h-full overflow-y-auto scrollbar-hide"
      >
        {/* Centered form */}
        <div className="flex h-full items-center justify-center px-6 py-12">
          <div className="w-full max-w-2xl bg-white/95 p-6 backdrop-blur-sm md:p-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="text-[10px] tracking-[0.45em] text-gaia-gray-400 uppercase">
                Заявка
              </span>
              <h2 className="mt-2 font-serif text-2xl text-gaia-black md:text-3xl">
                Оформить заказ
              </h2>
              <p className="mt-2 text-xs text-gaia-gray-600">
                Опишите модель — мы свяжемся с вами для обсуждения деталей.
              </p>
            </motion.div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-4 space-y-3"
              noValidate
            >
              {/* Description */}
              <div>
                <label
                  htmlFor="description"
                  className="mb-1 block text-[9px] tracking-[0.3em] text-gaia-gray-600 uppercase"
                >
                  Описание модели *
                </label>
                <textarea
                  id="description"
                  rows={2}
                  placeholder="Ткань, размерный ряд, количество..."
                  className="w-full resize-none border border-gaia-gray-200 bg-white px-3 py-2 text-sm text-gaia-black placeholder:text-gaia-gray-400 focus:border-gaia-black focus:outline-none"
                  {...register('description')}
                />
                {errors.description && (
                  <p className="mt-1 text-[10px] text-red-600">{errors.description.message}</p>
                )}
              </div>

              {/* Photo dropzone */}
              <div>
                <span className="mb-1 block text-[9px] tracking-[0.3em] text-gaia-gray-600 uppercase">
                  Фото модели *
                </span>
                <input
                  id="photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/heic"
                  className="sr-only"
                  {...register('photo')}
                  onChange={handleFileChange}
                />

                {!previewUrl ? (
                  <label
                    htmlFor="photo"
                    className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-gaia-gray-400 bg-white px-4 py-4 transition-colors hover:border-gaia-black"
                  >
                    <Upload size={16} strokeWidth={1} className="text-gaia-gray-400" />
                    <span className="mt-2 text-[10px] tracking-[0.15em] text-gaia-gray-600 uppercase">
                      Перетащите или выберите файл
                    </span>
                  </label>
                ) : (
                  <div className="relative border border-gaia-gray-200 bg-white p-2">
                    <img
                      src={previewUrl}
                      alt="Превью загруженного фото"
                      className="h-24 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={clearPhoto}
                      className="absolute top-2 right-2 bg-gaia-black p-1 text-white"
                      aria-label="Удалить фото"
                    >
                      <X size={12} strokeWidth={1.5} />
                    </button>
                  </div>
                )}
                {errors.photo && (
                  <p className="mt-1 text-[10px] text-red-600">{errors.photo.message as string}</p>
                )}
              </div>

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-1 block text-[9px] tracking-[0.3em] text-gaia-gray-600 uppercase"
                >
                  Имя *
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Ваше имя"
                  className="w-full border border-gaia-gray-200 bg-white px-3 py-2 text-sm text-gaia-black placeholder:text-gaia-gray-400 focus:border-gaia-black focus:outline-none"
                  {...register('name')}
                />
                {errors.name && (
                  <p className="mt-1 text-[10px] text-red-600">{errors.name.message}</p>
                )}
              </div>

              {/* Contact method and details in one row */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <fieldset>
                  <legend className="mb-1 text-[9px] tracking-[0.3em] text-gaia-gray-600 uppercase">
                    Где связаться *
                  </legend>
                  <div className="flex gap-2">
                    {CONTACT_OPTIONS.map((option) => (
                      <label
                        key={option.value}
                        className={`flex-1 cursor-pointer border px-2 py-1.5 text-[10px] tracking-[0.15em] uppercase transition-colors ${
                          selectedMethod === option.value
                            ? 'border-gaia-black bg-gaia-black text-white'
                            : 'border-gaia-gray-200 bg-white text-gaia-gray-600 hover:border-gaia-black'
                        }`}
                      >
                        <input
                          type="radio"
                          value={option.value}
                          className="sr-only"
                          {...register('contactMethod')}
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                  {errors.contactMethod && (
                    <p className="mt-1 text-[10px] text-red-600">{errors.contactMethod.message}</p>
                  )}
                </fieldset>

                <div>
                  <label
                    htmlFor="contactDetails"
                    className="mb-1 block text-[9px] tracking-[0.3em] text-gaia-gray-600 uppercase"
                  >
                    Контакт *
                  </label>
                  <input
                    id="contactDetails"
                    type="text"
                    placeholder="+7 999 000 00 00"
                    className="w-full border border-gaia-gray-200 bg-white px-3 py-2 text-sm text-gaia-black placeholder:text-gaia-gray-400 focus:border-gaia-black focus:outline-none"
                    {...register('contactDetails')}
                  />
                  {errors.contactDetails && (
                    <p className="mt-1 text-[10px] text-red-600">{errors.contactDetails.message}</p>
                  )}
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 border border-gaia-black bg-gaia-black px-6 py-3 text-[10px] tracking-[0.3em] text-white uppercase transition-opacity hover:opacity-80 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Отправка...
                  </>
                ) : (
                  'Отправить заявку'
                )}
              </button>

              {submitSuccess && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-xs text-gaia-gray-600"
                >
                  Заявка отправлена. Мы свяжемся с вами в ближайшее время.
                </motion.p>
              )}
            </form>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
