import type { Brand, Category, Order, Product } from '@/shared/types'

export const MOCK_CATEGORIES: Category[] = [
  { id: 'clothing', name: 'Одежда', icon: '🧥' },
  { id: 'shoes', name: 'Обувь', icon: '👟' },
  { id: 'accessories', name: 'Аксессуары', icon: '🧢' },
  { id: 'brands', name: 'Бренды', icon: '🏷️' }
]

export const MOCK_BRANDS: Brand[] = [
  { slug: 'acne-studios', name: 'Acne Studios', description: 'Шведский бренд, переосмысливающий современный гардероб', productCount: 248, popular: true },
  { slug: 'comme-des-garcons', name: 'Comme des Garçons', description: 'Авангардный японский бренд', productCount: 120, popular: true },
  { slug: 'rick-owens', name: 'Rick Owens', description: 'Мрачная эстетика и скульптурный крой', productCount: 95, popular: true },
  { slug: 'yohji-yamamoto', name: 'Yohji Yamamoto', description: 'Минимализм и асимметрия', productCount: 80, popular: true },
  { slug: 'y3', name: 'Y-3', description: 'Коллаборация adidas и Yohji Yamamoto', productCount: 60, popular: true },
  { slug: 'maison-margiela', name: 'Maison Margiela', description: 'Деконструкция и концептуальный дизайн', productCount: 70, popular: true },
  { slug: 'undercover', name: 'UNDERCOVER', description: 'Японский авангард', productCount: 50 },
  { slug: 'vetements', name: 'VETEMENTS', description: 'Уличная мода и оверсайз', productCount: 40 },
  { slug: 'enfants-riches', name: 'Enfants Riches Déprimés', description: 'Премиальная уличная мода', productCount: 45 },
  { slug: 'vivienne-westwood', name: 'Vivienne Westwood', description: 'Панк и британский стиль', productCount: 55 },
  { slug: 'yves-saint-laurent', name: 'Yves Saint Laurent', description: 'Классика и авангард', productCount: 90 },
  { slug: 'number-nine', name: 'Number (N)ine', description: 'Японский уличный стиль', productCount: 35 },
  { slug: 'dolce-gabbana', name: 'Dolce & Gabbana', description: 'Итальянский люкс', productCount: 110 }
]

const acneProducts: Product[] = Array.from({ length: 15 }, (_, i) => {
  const imgs = ['/images/acne-hoodie-print.jpg']
  return {
    id: `acne-${i + 1}`,
    name: 'Hooded Sweatshirt',
    brand: 'Acne Studios',
    brandSlug: 'acne-studios',
    category: 'clothing',
    price: 49900,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Белый', 'Молочный', 'Серый'],
    image: imgs[i % imgs.length],
    rating: 4.8,
    reviews: 200 + i
  }
})

export const MOCK_PRODUCTS: Product[] = [
  ...acneProducts,
  {
    id: 'p1',
    name: 'Оверсайз худи KODEX',
    brand: 'KODEX',
    brandSlug: 'kodex',
    category: 'clothing',
    price: 5490,
    oldPrice: 6990,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Черный', 'Серый'],
    image: '/images/acne-hoodie-print.jpg',
    rating: 4.8,
    reviews: 214
  },
  {
    id: 'p2',
    name: 'Футболка с принтом',
    brand: 'URBAN TRIBE',
    brandSlug: 'urbantribe',
    category: 'clothing',
    price: 1890,
    sizes: ['S', 'M', 'L'],
    colors: ['Белый'],
    image: '/images/acne-hoodie-print.jpg',
    rating: 4.6,
    reviews: 98
  },
  {
    id: 'p3',
    name: 'Классическая рубашка',
    brand: 'NORDFORM',
    brandSlug: 'nordform',
    category: 'clothing',
    price: 3290,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Голубой', 'Белый'],
    image: '/images/acne-hoodie-print.jpg',
    rating: 4.7,
    reviews: 156
  },
  {
    id: 'p4',
    name: 'Штаны карго',
    brand: 'KODEX',
    brandSlug: 'kodex',
    category: 'clothing',
    price: 4590,
    sizes: ['M', 'L', 'XL'],
    colors: ['Черный', 'Оливковый'],
    image: '/images/acne-hoodie-print.jpg',
    rating: 4.5,
    reviews: 132
  },
  {
    id: 'p5',
    name: 'Куртка бомбер',
    brand: 'ATELIER NM',
    brandSlug: 'atelier-nm',
    category: 'clothing',
    price: 7990,
    oldPrice: 9490,
    sizes: ['S', 'M', 'L'],
    colors: ['Черный'],
    image: '/images/acne-hoodie-print.jpg',
    rating: 4.9,
    reviews: 87
  },
  {
    id: 'p6',
    name: 'Кепка с логотипом',
    brand: 'URBAN TRIBE',
    brandSlug: 'urbantribe',
    category: 'accessories',
    price: 990,
    sizes: ['ONE'],
    colors: ['Черный'],
    image: '/images/acne-hoodie-print.jpg',
    rating: 4.4,
    reviews: 45
  }
]

export const MOCK_SALES: Product[] = Array.from({ length: 12 }, (_, i) => ({
  id: `sale-${i + 1}`,
  name: 'Hooded Sweatshirt',
  brand: 'Acne Studios',
  brandSlug: 'acne-studios',
  category: 'clothing',
  price: 34900,
  oldPrice: 49900,
  sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  colors: ['Серый'],
  image: '/images/acne-hoodie-print.jpg',
  rating: 4.8,
  reviews: 340 + i,
  description: 'Худи с принтом Acne Studios STOCKHOLM 1996'
}))

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-2412',
    date: '2026-11-28',
    status: 'delivered',
    total: 7380,
    items: [
      { productId: 'p1', name: 'Оверсайз худи KODEX', image: '/images/acne-hoodie-print.jpg', qty: 1 },
      { productId: 'p2', name: 'Футболка с принтом', image: '/images/acne-hoodie-print.jpg', qty: 1 }
    ]
  },
  {
    id: 'ORD-2413',
    date: '2026-12-02',
    status: 'shipped',
    total: 7990,
    items: [
      { productId: 'p5', name: 'Куртка бомбер', image: '/images/acne-hoodie-print.jpg', qty: 1 }
    ]
  }
]
