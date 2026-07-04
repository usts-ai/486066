export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  tag?: string;
  isNew?: boolean;
}

export interface Category {
  id: string;
  label: string;
  image: string;
}

export const categories: Category[] = [
  {
    id: 'sneakers',
    label: 'Sneakers',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
  },
  {
    id: 'streetwear',
    label: 'Streetwear',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
  },
  {
    id: 'drops',
    label: 'Drops',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop',
  },
  {
    id: 'accessoires',
    label: 'Accessoires',
    image: 'https://images.unsplash.com/photo-1627225924765-552d79cf47bd?w=400&h=400&fit=crop',
  },
];

export const featuredProducts: Product[] = [
  {
    id: 1,
    name: 'Air Max Pulse',
    brand: 'Nike',
    price: 159,
    originalPrice: 189,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop',
    tag: 'Best-seller',
    isNew: true,
  },
  {
    id: 2,
    name: 'Forum Low',
    brand: 'Adidas',
    price: 120,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop',
    tag: 'Exclusif',
  },
  {
    id: 3,
    name: 'Retro High OG',
    brand: 'Jordan',
    price: 210,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop',
    isNew: true,
  },
  {
    id: 4,
    name: 'Classic Hoodie',
    brand: 'Supreme',
    price: 98,
    originalPrice: 120,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=600&fit=crop',
    tag: '-18%',
  },
  {
    id: 5,
    name: '550 White Grey',
    brand: 'New Balance',
    price: 135,
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=600&fit=crop',
  },
  {
    id: 6,
    name: 'Cargo Street',
    brand: 'Off-White',
    price: 245,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=600&fit=crop',
    tag: 'Drop',
    isNew: true,
  },
];

export const heroImage =
  'https://images.unsplash.com/photo-1556906781-95a6e6ac7ba4?w=1200&h=1600&fit=crop';

export const dropBannerImage =
  'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=1200&h=800&fit=crop';
