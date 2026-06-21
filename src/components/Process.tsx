import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Lightbulb,
  Ruler,
  Scissors,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { content } from '../lib/content'
import { SectionShell } from './SectionShell'
import type { ProcessStep, SectionProps } from '../types'

const ICON_MAP = {
  lightbulb: Lightbulb,
  ruler: Ruler,
  scissors: Scissors,
  'shield-check': ShieldCheck,
  truck: Truck,
} as const

function StepIcon({ step }: { step: ProcessStep }) {
  const Icon = ICON_MAP[step.icon]
  return <Icon size={16} strokeWidth={1} />
}

export function Process({ id, zIndex }: SectionProps) {
  const { process } = content
  const [activeStep, setActiveStep] = useState(0)
  const current = process.steps[activeStep]

  return (
    <SectionShell
      id={id}
      zIndex={zIndex}
      image={process.image}
      imageAlt={process.imageAlt}
      overlayClass="bg-black/65"
    >
      <span className="text-[10px] tracking-[0.45em] text-white/50 uppercase">
        {process.label}
      </span>

      <h2 className="mt-2 font-serif text-2xl text-white md:text-3xl">{process.title}</h2>

      <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-white/70 md:text-sm">
        {process.intro}
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-2 md:gap-3">
        {process.steps.map((step, index) => {
          const isActive = index === activeStep
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveStep(index)}
              className={`flex h-9 w-9 items-center justify-center text-[10px] transition-colors md:h-10 md:w-10 ${
                isActive
                  ? 'bg-white text-gaia-black'
                  : 'border border-white/25 text-white/60 hover:border-white/50'
              }`}
              aria-label={step.title}
            >
              {isActive ? <StepIcon step={step} /> : `0${step.id}`}
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-5 max-w-sm"
        >
          <h3 className="font-serif text-lg text-white">{current.title}</h3>
          <p className="mt-2 text-xs leading-relaxed text-white/65 md:text-sm">
            {current.description}
          </p>
        </motion.div>
      </AnimatePresence>
    </SectionShell>
  )
}
