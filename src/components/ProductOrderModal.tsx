import { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Upload, Loader2 } from 'lucide-react'
import { orderFormSchema, type OrderFormSchema } from '../schemas/orderSchema'
import type { ContactMethod } from '../types'

const CONTACT_OPTIONS: { value: ContactMethod; label: string }[] = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'telegram', label: 'Telegram' },
  { value: 'phone', label: 'Телефон' },
]

interface ProductOrderModalProps {
  isOpen: boolean
  onClose: () => void
  productName: string
}

export function ProductOrderModal({ isOpen, onClose, productName }: ProductOrderModalProps) {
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
      formData.append('productName', productName)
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

      setTimeout(() => {
        setSubmitSuccess(false)
        onClose()
      }, 2000)
    } catch (error) {
      console.error('[Gaia Design] Order submission failed:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[201] flex items-center justify-center p-4"
          >
            <div
              className="w-full max-w-lg bg-white p-6 md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-serif text-2xl text-gaia-black md:text-3xl">Заказать</h2>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-gaia-gray-400 transition-colors hover:text-gaia-black"
                  aria-label="Закрыть"
                >
                  <X size={24} strokeWidth={1} />
                </button>
              </div>

              <p className="mb-4 text-sm text-gaia-gray-600">
                Вы заказываете: <span className="font-medium text-gaia-black">{productName}</span>
              </p>

              {submitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-8 text-center"
                >
                  <p className="text-lg text-gaia-black">Заявка отправлена!</p>
                  <p className="mt-2 text-sm text-gaia-gray-600">Мы свяжемся с вами в ближайшее время.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-[10px] tracking-[0.3em] text-gaia-gray-600 uppercase"
                    >
                      Имя *
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Ваше имя"
                      className="w-full border border-gaia-gray-200 bg-white px-4 py-3 text-base text-gaia-black placeholder:text-gaia-gray-400 focus:border-gaia-black focus:outline-none"
                      {...register('name')}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Photo dropzone */}
                  <div>
                    <span className="mb-2 block text-[10px] tracking-[0.3em] text-gaia-gray-600 uppercase">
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
                        className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-gaia-gray-400 bg-white px-6 py-6 transition-colors hover:border-gaia-black"
                      >
                        <Upload size={20} strokeWidth={1} className="text-gaia-gray-400" />
                        <span className="mt-3 text-xs tracking-[0.15em] text-gaia-gray-600 uppercase">
                          Перетащите или выберите файл
                        </span>
                      </label>
                    ) : (
                      <div className="relative border border-gaia-gray-200 bg-white p-2">
                        <img
                          src={previewUrl}
                          alt="Превью загруженного фото"
                          className="h-32 w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={clearPhoto}
                          className="absolute top-4 right-4 bg-gaia-black p-1 text-white"
                          aria-label="Удалить фото"
                        >
                          <X size={14} strokeWidth={1.5} />
                        </button>
                      </div>
                    )}
                    {errors.photo && (
                      <p className="mt-1 text-xs text-red-600">{errors.photo.message as string}</p>
                    )}
                  </div>

                  {/* Contact method and details in one row */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <fieldset>
                      <legend className="mb-2 text-[10px] tracking-[0.3em] text-gaia-gray-600 uppercase">
                        Где связаться *
                      </legend>
                      <div className="flex gap-2">
                        {CONTACT_OPTIONS.map((option) => (
                          <label
                            key={option.value}
                            className={`flex-1 cursor-pointer border px-3 py-2 text-[10px] tracking-[0.15em] uppercase transition-colors ${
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
                        <p className="mt-1 text-xs text-red-600">{errors.contactMethod.message}</p>
                      )}
                    </fieldset>

                    <div>
                      <label
                        htmlFor="contactDetails"
                        className="mb-2 block text-[10px] tracking-[0.3em] text-gaia-gray-600 uppercase"
                      >
                        Контакт *
                      </label>
                      <input
                        id="contactDetails"
                        type="text"
                        placeholder="+7 999 000 00 00"
                        className="w-full border border-gaia-gray-200 bg-white px-4 py-3 text-sm text-gaia-black placeholder:text-gaia-gray-400 focus:border-gaia-black focus:outline-none"
                        {...register('contactDetails')}
                      />
                      {errors.contactDetails && (
                        <p className="mt-1 text-xs text-red-600">{errors.contactDetails.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 border border-gaia-black bg-gaia-black px-8 py-4 text-[11px] tracking-[0.3em] text-white uppercase transition-opacity hover:opacity-80 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Отправка...
                      </>
                    ) : (
                      'Отправить заявку'
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
