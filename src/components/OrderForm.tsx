import { useState, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Upload, X, Loader2 } from 'lucide-react'
import { content } from '../lib/content'
import { submitOrder } from '../api/submitOrder'
import { orderFormSchema, type OrderFormSchema } from '../schemas/orderSchema'
import { SectionShell } from './SectionShell'
import type { SectionProps } from '../types'

export function OrderForm({ id, zIndex }: SectionProps) {
  const { order } = content
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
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
  const photoFiles = watch('photo')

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
    setSubmitError(null)

    try {
      const formData = new FormData()
      formData.append('description', data.description)
      formData.append('name', data.name)
      formData.append('contactMethod', data.contactMethod)
      formData.append('contactDetails', data.contactDetails)
      formData.append('photo', data.photo[0])

      const result = await submitOrder(formData)

      if (!result.success) {
        setSubmitError(result.error ?? order.error)
        return
      }

      setSubmitSuccess(true)
      reset()
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      setPreviewUrl(null)
      setTimeout(() => setSubmitSuccess(false), 4000)
    } catch {
      setSubmitError(order.error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'w-full border border-white/20 bg-black/30 px-3 py-1.5 text-base text-white placeholder:text-white/30 backdrop-blur-sm focus:border-white focus:outline-none md:py-2'

  return (
    <SectionShell
      id={id}
      zIndex={zIndex}
      image={order.image}
      imageAlt={order.imageAlt}
      overlayClass="bg-black/70"
      className="section-card"
      dense
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="order-form-scale w-full max-w-md text-left"
      >
        <div className="text-center">
          <span className="text-[9px] tracking-[0.4em] text-white/50 uppercase md:text-[10px]">
            {order.label}
          </span>
          <h2 className="mt-0.5 font-serif text-lg text-white md:mt-1 md:text-2xl lg:text-3xl">
            {order.title}
          </h2>
          <p className="mt-0.5 hidden text-xs text-white/60 sm:block">{order.subtitle}</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-2 space-y-1.5 md:mt-3 md:space-y-2"
          noValidate
        >
          <div>
            <label
              htmlFor="description"
              className="mb-0.5 block text-[9px] tracking-[0.28em] text-white/50 uppercase md:text-[10px]"
            >
              {order.fields.description.label}
            </label>
            <textarea
              id="description"
              rows={1}
              placeholder={order.fields.description.placeholder}
              className={`${inputClass} resize-none md:rows-2`}
              style={{ minHeight: '2.25rem' }}
              {...register('description')}
            />
            {errors.description && (
              <p className="mt-0.5 text-[10px] text-red-300 md:text-xs">{errors.description.message}</p>
            )}
          </div>

          <div>
            <span className="mb-0.5 block text-[9px] tracking-[0.28em] text-white/50 uppercase md:text-[10px]">
              {order.fields.photo.label}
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
                className="flex cursor-pointer items-center justify-center gap-2 border border-dashed border-white/30 bg-black/20 px-3 py-2 backdrop-blur-sm transition-colors hover:border-white/60 md:flex-col md:py-3"
              >
                <Upload size={16} strokeWidth={1} className="shrink-0 text-white/50" />
                <span className="text-[10px] tracking-[0.12em] text-white/60 uppercase md:text-xs">
                  {order.fields.photo.dropzone}
                </span>
                <span className="hidden text-[10px] text-white/40 md:inline">
                  {order.fields.photo.hint}
                </span>
              </label>
            ) : (
              <div className="flex items-center gap-2 border border-white/20 bg-black/30 p-1.5 backdrop-blur-sm">
                <img src={previewUrl} alt="Превью" className="h-10 w-10 shrink-0 object-cover md:h-14 md:w-14" />
                <p className="min-w-0 flex-1 truncate text-[10px] text-white/60 md:text-xs">
                  {photoFiles?.[0]?.name}
                </p>
                <button
                  type="button"
                  onClick={clearPhoto}
                  className="shrink-0 bg-white p-1 text-gaia-black"
                  aria-label="Удалить фото"
                >
                  <X size={12} strokeWidth={1.5} />
                </button>
              </div>
            )}
            {errors.photo && (
              <p className="mt-0.5 text-[10px] text-red-300 md:text-xs">{errors.photo.message as string}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-1.5 md:gap-2">
            <div>
              <label
                htmlFor="name"
                className="mb-0.5 block text-[9px] tracking-[0.28em] text-white/50 uppercase md:text-[10px]"
              >
                {order.fields.name.label}
              </label>
              <input
                id="name"
                type="text"
                placeholder={order.fields.name.placeholder}
                className={inputClass}
                {...register('name')}
              />
              {errors.name && (
                <p className="mt-0.5 text-[10px] text-red-300 md:text-xs">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contactDetails"
                className="mb-0.5 block text-[9px] tracking-[0.28em] text-white/50 uppercase md:text-[10px]"
              >
                {order.fields.contactDetails.label}
              </label>
              <input
                id="contactDetails"
                type="text"
                placeholder={order.fields.contactDetails.placeholder}
                className={inputClass}
                {...register('contactDetails')}
              />
              {errors.contactDetails && (
                <p className="mt-0.5 text-[10px] text-red-300 md:text-xs">
                  {errors.contactDetails.message}
                </p>
              )}
            </div>
          </div>

          <fieldset>
            <legend className="mb-1 text-[9px] tracking-[0.28em] text-white/50 uppercase md:text-[10px]">
              {order.fields.contactMethod.label}
            </legend>
            <div className="grid grid-cols-3 gap-1 md:gap-1.5">
              {order.contactOptions.map((option) => (
                <label
                  key={option.value}
                  className={`cursor-pointer border px-1 py-1.5 text-center text-[9px] tracking-[0.08em] uppercase transition-colors md:px-3 md:py-2 md:text-[10px] ${
                    selectedMethod === option.value
                      ? 'border-white bg-white text-gaia-black'
                      : 'border-white/25 text-white/70 hover:border-white/50'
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
              <p className="mt-0.5 text-center text-[10px] text-red-300 md:text-xs">
                {errors.contactMethod.message}
              </p>
            )}
          </fieldset>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 border border-white bg-white px-4 py-2.5 text-[10px] tracking-[0.22em] text-gaia-black uppercase transition-opacity hover:opacity-80 disabled:opacity-50 md:py-3 md:text-[11px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                {order.submitting}
              </>
            ) : (
              order.submit
            )}
          </button>

          {submitSuccess && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-xs text-white/70"
            >
              {order.success}
            </motion.p>
          )}

          {submitError && (
            <p className="text-center text-xs text-red-300">{submitError}</p>
          )}
        </form>
      </motion.div>
    </SectionShell>
  )
}
