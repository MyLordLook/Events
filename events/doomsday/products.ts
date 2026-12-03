import type { Product, SizeOption } from '../../src/types';

export const assetPath = '/events/doomsday/assets';
export const sizes: SizeOption[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const eventPrice = 749;
export const eventOriginalPrice = 1299;
const artwork = [
  { code: 'LL-001', name: 'Doom 1', prefix: 'doom-1' },
  { code: 'LL-002', name: 'Doom 2', prefix: 'doom-2' },
];

// Replace null with actual stock counts for every size when launch inventory is confirmed.
// A total of zero across both products shows Sold out. Null means stock is pending.
const stock: Record<string, Partial<Record<SizeOption, number>> | null> = {
  'LL-001': { XS: 30, S: 30, M: 30, L: 30, XL: 30, XXL: 30 },
  'LL-002': { XS: 30, S: 30, M: 30, L: 30, XL: 30, XXL: 30 },
};

export const placeholders = Array.from({ length: 6 }, (_, index) => ({
  code: `LL-00${index + 3}`,
  name: `Design 0${index + 3}`,
  price: eventPrice,
  originalPrice: eventOriginalPrice,
}));

export const stockConfigured = artwork.every(({ code }) => stock[code] !== null);
export const eventProducts: Product[] = artwork.map(({ code, name, prefix }) => ({
  id: `event-${code.toLowerCase()}`, code, name,
  price: eventPrice, original_price: eventOriginalPrice, description: '',
  category_id: null, brand: 'Lord Look', tags: [], colors: [{ name: 'Black', hex: '#111111' }],
  keywords: [], is_trending: false, is_featured: false, is_active: true,
  rating_avg: 0, rating_count: 0, created_at: '', updated_at: '',
  product_images: ['back', 'front'].map((side, index) => ({
    id: `${code}-${side}`, product_id: `event-${code.toLowerCase()}`,
    url: `${assetPath}/${prefix}-${side}.webp`, alt: `${name} T-shirt, ${side} view`, sort_order: index,
  })),
  product_sizes: sizes.map((size) => ({
    id: `${code}-${size}`, product_id: `event-${code.toLowerCase()}`, size,
    stock: stockConfigured ? stock[code]?.[size] ?? 0 : import.meta.env.DEV ? 3 : 0,
  })),
}));
