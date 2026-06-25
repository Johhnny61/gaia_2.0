import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Lightbulb,
  Ruler,
  Scissors,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { PROCESS_STEPS } from '../constants/process'
import { SectionWrapper } from './SectionWrapper'
import type { ProcessStep, SectionProps } from '../types'

const ICON_MAP = {
  lightbulb: Lightbulb,
  ruler: Ruler,
  scissors: Scissors,
  'shield-check': ShieldCheck,
  truck: Truck,
} as const

const PROCESS_IMAGES = [
  '/images/sections/process.jpg',
  '/images/sections/process.jpg',
  '/images/sections/process.jpg',
  '/images/sections/process.jpg',
  '/images/sections/process.jpg',
]

function StepIcon({ step }: { step: ProcessStep }) {
  const Icon = ICON_MAP[step.icon]
  return <Icon size={20} strokeWidth={1} />
}

export function Process({ id, zIndex }: SectionProps) {
  const [activeStep, setActiveStep] = useState(0)
  const current = PROCESS_STEPS[activeStep]

  return (
    <SectionWrapper id={id} zIndex={zIndex} className="bg-gaia-white">
      {/* Background image */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeStep}
            src={PROCESS_IMAGES[activeStep]}
            alt={current.title}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Centered content */}
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <span className="text-[10px] tracking-[0.45em] text-white/60 uppercase">
          Почему мы
        </span>

        <h2 className="mt-4 font-serif text-3xl text-white md:text-4xl">
          Этапы производства
        </h2>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">
          Прозрачный процесс от идеи до доставки. Каждый этап контролируется
          нашими специалистами — вы всегда знаете, на какой стадии ваш заказ.
        </p>

        {/* Steps timeline */}
        <div className="mt-10 max-w-2xl space-y-0">
          {PROCESS_STEPS.map((step, index) => {
            const isActive = index === activeStep
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(index)}
                className={`group flex w-full items-center justify-center gap-4 border-t border-white/20 py-4 text-center transition-colors ${
                  isActive ? 'opacity-100' : 'opacity-50 hover:opacity-80'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center text-[11px] tracking-wider ${
                    isActive
                      ? 'bg-white text-gaia-black'
                      : 'border border-white/30 text-white/60'
                  }`}
                >
                  {isActive ? <StepIcon step={step} /> : `0${step.id}`}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-lg text-white">{step.title}</h3>
                  <AnimatePresence>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-1 text-sm leading-relaxed text-white/80"
                      >
                        {step.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
