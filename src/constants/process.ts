import type { ProcessStep } from '../types'

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    title: 'Идея',
    description: 'Обсуждаем концепцию, ткани и технические требования к модели.',
    icon: 'lightbulb',
  },
  {
    id: 2,
    title: 'Лекала',
    description: 'Разрабатываем точные лекала и создаём первый образец.',
    icon: 'ruler',
  },
  {
    id: 3,
    title: 'Пошив',
    description: 'Мастера фабрики выполняют пошив с контролем каждого шва.',
    icon: 'scissors',
  },
  {
    id: 4,
    title: 'ОТК',
    description: 'Многоступенчатый контроль качества перед передачей заказа.',
    icon: 'shield-check',
  },
  {
    id: 5,
    title: 'Доставка',
    description: 'Аккуратная упаковка и доставка готовой продукции.',
    icon: 'truck',
  },
]
