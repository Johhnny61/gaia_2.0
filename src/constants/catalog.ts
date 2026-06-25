import type { CatalogItem } from '../types'

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: '1',
    title: 'Structured Blazer',
    category: 'Tailoring',
    subtitle: 'Premium Italian Wool',
    imageUrl: '/images/catalog/blazer.jpg',
    images: ['/images/catalog/blazer.jpg', '/images/catalog/blazer-2.jpg', '/images/catalog/blazer-3.jpg'],
    description: 'Изысканный пиджак из премиальной итальянской шерсти. Идеальный баланс между классическим кроем и современным силуэтом. Подходит как для деловых встреч, так и для особых случаев.',
  },
  {
    id: '2',
    title: 'Silk Evening Dress',
    category: 'Evening Wear',
    subtitle: 'Handcrafted Silk',
    imageUrl: '/images/catalog/dress.jpg',
    images: ['/images/catalog/dress.jpg', '/images/catalog/dress-2.jpg', '/images/catalog/dress-3.jpg'],
    description: 'Вечернее платье из натурального шелка ручной работы. Элегантный дизайн с акцентом на деталях. Идеально для особых мероприятий и торжественных событий.',
  },
  {
    id: '3',
    title: 'Cashmere Coat',
    category: 'Outerwear',
    subtitle: 'Mongolian Cashmere',
    imageUrl: '/images/catalog/coat.jpg',
    images: ['/images/catalog/coat.jpg', '/images/catalog/coat-2.jpg', '/images/catalog/coat-3.jpg'],
    description: 'Кашемировое пальто из монгольского кашемира высшего качества. Невероятно мягкое и теплое, с утонченным кроем. Инвестиция в ваш гардероб на многие сезоны.',
  },
  {
    id: '4',
    title: 'Minimal Shirt',
    category: 'Essentials',
    subtitle: 'Egyptian Cotton',
    imageUrl: '/images/catalog/shirt.jpg',
    images: ['/images/catalog/shirt.jpg', '/images/catalog/shirt-2.jpg', '/images/catalog/shirt-3.jpg'],
    description: 'Минималистичная рубашка из египетского хлопка. Идеальный крой и безупречное качество. Базовая вещь для любого гардероба, которая никогда не выходит из моды.',
  },
  {
    id: '5',
    title: 'Wool Trousers',
    category: 'Tailoring',
    subtitle: 'Merino Wool Blend',
    imageUrl: '/images/catalog/trousers.jpg',
    images: ['/images/catalog/trousers.jpg', '/images/catalog/trousers-2.jpg', '/images/catalog/trousers-3.jpg'],
    description: 'Брюки из смеси мериносовочной шерсти. Комфортный крой и премиальные материалы. Идеально сочетаются с пиджаками из нашей коллекции.',
  },
  {
    id: '6',
    title: 'Knit Collection',
    category: 'Knitwear',
    subtitle: 'Premium Alpaca',
    imageUrl: '/images/catalog/knit.jpg',
    images: ['/images/catalog/knit.jpg', '/images/catalog/knit-2.jpg', '/images/catalog/knit-3.jpg'],
    description: 'Коллекция трикотажа из премиальной альпаки. Мягкая, теплая и стильная. Идеальный выбор для уютного образа без потери элегантности.',
  },
]

export function findProduct(productId: string, products: CatalogItem[]) {
  return products.find((p) => p.id === productId)
}
