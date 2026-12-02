import { Product, Category } from '../types';

export const MOCK_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'T-Shirts', slug: 'tshirts', description: 'Premium tees', image_url: 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=400', created_at: '' },
 // { id: 'cat-2', name: 'Shirts', slug: 'shirts', description: 'Formal & casual', image_url: 'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=400', created_at: '' },
 // { id: 'cat-3', name: 'Hoodies', slug: 'hoodies', description: 'Cozy hoodies', image_url: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400', created_at: '' },
 // { id: 'cat-4', name: 'Trousers', slug: 'trousers', description: 'Slim & regular fit', image_url: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400', created_at: '' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p-001', code: 'LL-TS-001', name: 'Waves off kanagawa',
    description: 'Featuring The Great Wave off Kanagawa, Hokusais legendary woodblock print that has inspired generations across the world. \n Crafted from premium French Terry cotton with a refined oversized fit, blending exceptional comfort with a timeless artistic legacy',
    price: 699, original_price: 799, category_id: 'cat-1', brand: 'LordLook',
    tags: ['bestseller', 'casual', 'cotton', 'french terry'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Beige', hex: '#d1c29c' },

    ],
    keywords: ['white tshirt', 'basic tee', 'cotton tshirt', 'essential tee', 'plain tshirt', 'everyday wear'],
    is_trending: true, is_featured: true, is_active: true,
    rating_avg: 4.5, rating_count: 1, created_at: '', updated_at: '',
    product_images: [
      { id: 'img-1', product_id: 'p-001', url: '/Products/PD1/PD1-1.jpg', alt: 'Classic White Tee', sort_order: 0 },
      { id: 'img-2', product_id: 'p-001', url: '/Products/PD1/PD1-2.png', alt: 'Classic White Tee back', sort_order: 1 },
      { id: 'img-3', product_id: 'p-001', url: '/Products/PD1/PD1-3.png', alt: 'Classic White Tee detail', sort_order: 2 },
      { id: 'img-4', product_id: 'p-001', url: '/Products/PD1/PD1-4.png', alt: 'Classic White Tee lifestyle', sort_order: 3 },
      { id: 'img-5', product_id: 'p-001', url: '/Products/PD1/PD1-5.png', alt: 'Classic White Tee alternate', sort_order: 4 },
      { id: 'img-6', product_id: 'p-001', url: '/Products/PD1/PD1-6.png', alt: 'Classic White Tee alternate', sort_order: 5 }

    ],
    product_sizes: [
      { id: 's5', product_id: 'p-001', size: 'XS', stock: 5 },
      { id: 's1', product_id: 'p-001', size: 'S', stock: 15 },
      { id: 's2', product_id: 'p-001', size: 'M', stock: 20 },
      { id: 's3', product_id: 'p-001', size: 'L', stock: 18 },
      { id: 's4', product_id: 'p-001', size: 'XL', stock: 10 },
      
    ],
  },
  {
    id: 'p-002', code: 'LL-SH-002', name: 'Dolphin',
    description: 'Where the sea whispers, the soul remembers. Every wave carries a story, every tide leaves a trace. \n Made from premium French Terry cotton in our signature oversized fit.',
    price: 599, original_price: 999, category_id: 'cat-2', brand: 'LordLook',
    tags: ['formal', 'slim-fit', 'oxford'],
    colors: [
  { name: 'Royal Blue', hex: '#3E5F9E' },
  { name: 'Lavender', hex: '#7D7DB7' },
],
    keywords: ['oxford shirt', 'formal shirt', 'office wear', 'slim fit shirt', 'dress shirt', 'business casual'],
    is_trending: true, is_featured: false, is_active: true,
    rating_avg: 4.7, rating_count: 89, created_at: '', updated_at: '',
    product_images: [
      { id: 'img-7', product_id: 'p-002', url: '/Products/PD2/PD2-1.png', alt: 'T-Shirt front', sort_order: 0 },
      { id: 'img-8', product_id: 'p-002', url: '/Products/PD2/PD2-2.png', alt: 'T-Shirt styled', sort_order: 1 },
      { id: 'img-9', product_id: 'p-002', url: '/Products/PD2/PD2-3.png', alt: 'T-Shirt close', sort_order: 2 },
      { id: 'img-10', product_id: 'p-002', url: '/Products/PD2/PD2-4.png', alt: 'T-Shirt back', sort_order: 3 },
      { id: 'img-11', product_id: 'p-002', url: '/Products/PD2/PD2-5.png', alt: 'T-Shirt back', sort_order: 4 },
      { id: 'img-12', product_id: 'p-002', url: '/Products/PD2/PD2-6.png', alt: 'T-Shirt back', sort_order: 5 },

    ],
    product_sizes: [
      { id: 's10', product_id: 'p-002', size: 'XS', stock: 5 },
      { id: 's6', product_id: 'p-002', size: 'S', stock: 8 },
      { id: 's7', product_id: 'p-002', size: 'M', stock: 12 },
      { id: 's8', product_id: 'p-002', size: 'L', stock: 14 },
      { id: 's9', product_id: 'p-002', size: 'XL', stock: 7 },
    ],
  },   
  {
    id: 'p-003', code: 'LL-HD-003', name: 'The Fall of Icarus',
    description: 'Featuring \'The Fall of Icarus\', inspired by the timeless tale of ambition, ascent, and the consequences of flying too close to the sun. Crafted from premium French Terry cotton with a refined oversized fit, blending everyday comfort with a thought-provoking artistic narrative.',
    price: 699, original_price: 999, category_id: 'cat-3', brand: 'LordLook',
    tags: ['hoodie', 'fleece', 'winter'],
    colors: [

      { name: 'Black', hex: '#1A1A1A' },

    ],
    keywords: ['fleece hoodie', 'warm hoodie', 'winter wear', 'pullover', 'hooded sweatshirt', 'cozy hoodie'],
    is_trending: false, is_featured: true, is_active: true,
    rating_avg: 4.8, rating_count: 214, created_at: '', updated_at: '',
    product_images: [
      { id: 'img-13', product_id: 'p-003', url: '/Products/PD3/PD3-1.png', alt: 'T-Shirt front', sort_order: 0 },
      { id: 'img-14', product_id: 'p-003', url: '/Products/PD3/PD3-2.png', alt: 'T-Shirt back', sort_order: 1 },
      { id: 'img-15', product_id: 'p-003', url: '/Products/PD3/PD3-3.png', alt: 'T-Shirt detail', sort_order: 2 },
      { id: 'img-16', product_id: 'p-003', url: '/Products/PD3/PD3-4.png', alt: 'T-Shirt lifestyle', sort_order: 3 },
      { id: 'img-17', product_id: 'p-003', url: '/Products/PD3/PD3-5.png', alt: 'T-Shirt lifestyle', sort_order: 4 },
      { id: 'img-18', product_id: 'p-003', url: '/Products/PD3/PD3-6.png', alt: 'T-Shirt lifestyle', sort_order: 5 },
    ],
    product_sizes: [
      { id: 's10', product_id: 'p-003', size: 'XS', stock: 6 },
      { id: 's11', product_id: 'p-003', size: 'S', stock: 9 },
      { id: 's12', product_id: 'p-003', size: 'M', stock: 11 },
      { id: 's13', product_id: 'p-003', size: 'L', stock: 8 },
      { id: 's14', product_id: 'p-003', size: 'XL', stock: 4 },
    ],
  },
  {
    id: 'p-004', code: 'LL-TR-004', name: 'Dream Reality',
    description: 'Featuring a fragmented portrait exploring the space between dreams and reality, Dream Reality challenges perception and invites you to see beyond the familiar. Crafted from premium French Terry cotton in a refined oversized fit, it pairs everyday comfort with a thought-provoking visual expression.',
    price: 699, original_price: 999, category_id: 'cat-4', brand: 'LordLook',
    tags: ['chino', 'casual', 'slim'],
    colors: [
      { name: 'Beige', hex: '#F5F5DC' },
      { name: 'Black', hex: '#1A1A1A' },
     
    ],
    keywords: ['chino pants', 'slim trousers', 'casual pants', 'stretch chinos', 'office pants', 'formal trousers'],
    is_trending: true, is_featured: false, is_active: true,
    rating_avg: 4.4, rating_count: 67, created_at: '', updated_at: '',
    product_images: [
      { id: 'img-19', product_id: 'p-004', url: '/Products/PD4/PD4-1.png', alt: 'T-Shirt front', sort_order: 0 },
      { id: 'img-20', product_id: 'p-004', url: '/Products/PD4/PD4-2.png', alt: 'T-Shirt back', sort_order: 1 },
      { id: 'img-21', product_id: 'p-004', url: '/Products/PD4/PD4-3.png', alt: 'T-Shirt detail', sort_order: 2 },
      { id: 'img-22', product_id: 'p-004', url: '/Products/PD4/PD4-4.png', alt: 'T-Shirt lifestyle', sort_order: 3 },
      { id: 'img-23', product_id: 'p-004', url: '/Products/PD4/PD4-5.png', alt: 'T-Shirt lifestyle', sort_order: 4 },
      { id: 'img-24', product_id: 'p-004', url: '/Products/PD4/PD4-6.png', alt: 'T-Shirt lifestyle', sort_order: 5 },
    ],
    product_sizes: [
      { id: 's15', product_id: 'p-004', size: 'XS', stock: 7 },
      { id: 's16', product_id: 'p-004', size: 'S', stock: 8 },
      { id: 's17', product_id: 'p-004', size: 'M', stock: 13 },
      { id: 's18', product_id: 'p-004', size: 'L', stock: 10 },
      { id: 's19', product_id: 'p-004', size: 'XL', stock: 6 },
    ],
  },
  {
    id: 'p-005', code: 'LL-TS-005', name: 'Caffeine and Chaos',
    description: 'A bold graphic that captures the beautiful chaos of coffee-fuelled days and the energy of doing things your own way. A little caffeine, a little chaos, and a whole different personality.',
    price: 599, original_price: 999, category_id: 'cat-1', brand: 'LordLook',
    tags: ['graphic', 'streetwear', 'bold'],
    colors: [
      { name: 'Black', hex: '#1A1A1A' },
      { name: 'Green', hex: '#24572A' },

    ],
    keywords: ['graphic tee', 'streetwear', 'printed tshirt', 'bold print', 'urban fashion', 'statement tee'],
    is_trending: true, is_featured: true, is_active: true,
    rating_avg: 4.3, rating_count: 156, created_at: '', updated_at: '',
    product_images: [
      { id: 'img-25', product_id: 'p-005', url: '/Products/PD5/PD5-1.png', alt: 'T-Shirt front', sort_order: 0 },
      { id: 'img-26', product_id: 'p-004', url: '/Products/PD5/PD5-2.png', alt: 'T-Shirt back', sort_order: 1 },
     
    ],
    product_sizes: [
      { id: 's19', product_id: 'p-005', size: 'XS', stock: 5 },
      { id: 's20', product_id: 'p-005', size: 'S', stock: 12 },
      { id: 's21', product_id: 'p-005', size: 'M', stock: 18 },
      { id: 's22', product_id: 'p-005', size: 'L', stock: 15 },
      { id: 's23', product_id: 'p-005', size: 'XL', stock: 9 },
    ],
  },
  {
    id: 'p-006', code: 'LL-SH-006', name: 'Meet DINO',
    description: 'Sometimes, the best response is no response at all. A little distance from the noise, a moment to disconnect, and the freedom to be unavailable without feeling the need to explain.',
    price: 599, original_price: 999, category_id: 'cat-2', brand: 'LordLook',
    tags: ['linen', 'summer', 'casual'],
    colors: [
      
      { name: 'Black', hex: '#1A1A1A' },
  
    ],
    keywords: ['linen shirt', 'summer shirt', 'breathable shirt', 'vacation wear', 'beach shirt', 'lightweight shirt'],
    is_trending: false, is_featured: true, is_active: true,
    rating_avg: 4.6, rating_count: 43, created_at: '', updated_at: '',
    product_images: [
      { id: 'img-27', product_id: 'p-006', url: '/Products/PD6/PD6-1.png', alt: 'T-Shirt front', sort_order: 0 },
      { id: 'img-28', product_id: 'p-006', url: '/Products/PD6/PD6-2.jpeg', alt: 'T-Shirt back', sort_order: 1 },
    ],
    product_sizes: [
      { id: 's24', product_id: 'p-006', size: 'XS', stock: 5 },
      { id: 's25', product_id: 'p-006', size: 'S', stock: 12 },
      { id: 's26', product_id: 'p-006', size: 'M', stock: 18 },
      { id: 's27', product_id: 'p-006', size: 'L', stock: 15 },
      { id: 's28', product_id: 'p-006', size: 'XL', stock: 9 },
    ],
  },  
  {
    id: 'p-007', code: 'LL-HD-007', name: 'Spidy',
    description: 'Featuring spidy, inspired by the iconic Soider Man. Crafted from premium French Terry cotton with a refined oversized fit, bringing together everyday comfort and a bold statement of individuality.',
    price: 499, original_price: 499, category_id: 'cat-3', brand: 'LordLook',
    tags: ['athletic', 'zip', 'sport'],
    colors: [
      
      { name: 'Red', hex: '#CC2936' },
      { name: 'Black', hex: '#1A1A1A' },

    ],
    keywords: ['zip hoodie', 'oversized tees', 'casual wear', 'track hoodie', 'sportswear', 'zip up sweatshirt'],
    is_trending: true, is_featured: false, is_active: true,
    rating_avg: 4.2, rating_count: 91, created_at: '', updated_at: '',
    product_images: [
      { id: 'img-29', product_id: 'p-007', url: '/Products/PD7/PD7-1.png', alt: 'T-Shirt front', sort_order: 0 },
      { id: 'img-30', product_id: 'p-007', url: '/Products/PD7/PD7-2.Png', alt: 'T-Shirt back', sort_order: 1 },
    ],
    product_sizes: [
      { id: 's29', product_id: 'p-007', size: 'XS', stock: 5 },
      { id: 's30', product_id: 'p-007', size: 'S', stock: 12 },
      { id: 's31', product_id: 'p-007', size: 'M', stock: 18 },
      { id: 's32', product_id: 'p-007', size: 'L', stock: 15 },
      { id: 's33', product_id: 'p-007', size: 'XL', stock: 9 },
    ],
  },
  {
    id: 'p-008', code: 'LL-TR-008', name: 'Veni Vidi Vici',
    description: 'Featuring the iconic imagery of Julius Caesar, inspired by his legendary words Veni, Vidi, Vici and the enduring legacy of ambition and conquest. Made from premium French Terry cotton with a refined oversized fit. Exceptional comfort with a timeless historical statement.',
    price: 699, original_price: 999, category_id: 'cat-4', brand: 'LordLook',
    tags: ['cargo', 'utility', 'streetwear'],
    colors: [
      { name: 'Black', hex: '#1A1A1A' },
    ],
    keywords: ['cargo pants', 'combat trousers', 'utility pants', 'multi pocket', 'streetwear pants', 'ripstop trousers'],
    is_trending: false, is_featured: true, is_active: true,
    rating_avg: 4.6, rating_count: 77, created_at: '', updated_at: '',
    product_images: [
      { id: 'img-31', product_id: 'p-008', url: '/Products/PD8/PD8-1.png', alt: 'T-Shirt front', sort_order: 0 },
      { id: 'img-32', product_id: 'p-008', url: '/Products/PD8/PD8-2.Png', alt: 'T-Shirt back', sort_order: 1 },
    ],
    product_sizes: [
      { id: 's34', product_id: 'p-008', size: 'XS', stock: 5 },
      { id: 's35', product_id: 'p-008', size: 'S', stock: 12 },
      { id: 's36', product_id: 'p-008', size: 'M', stock: 18 },
      { id: 's37', product_id: 'p-008', size: 'L', stock: 15 },
      { id: 's38', product_id: 'p-008', size: 'XL', stock: 9 },
    ],
  }, /*  >>>>>>>>> disbaled   
 {
    id: 'p-009', code: 'LL-HD-007', name: 'Zip-Up Track Hoodie',
    description: 'Athletic zip-up hoodie with moisture-wicking inner lining. Perfect for gym sessions or casual streetwear.',
    price: 1799, original_price: 2799, category_id: 'cat-3', brand: 'LordLook',
    tags: ['athletic', 'zip', 'sport'],
    colors: [
      { name: 'Black', hex: '#1A1A1A' },
      { name: 'Grey', hex: '#808080' },
      { name: 'Navy', hex: '#1E3A5F' },
    ],
    keywords: ['zip hoodie', 'athletic hoodie', 'gym wear', 'track hoodie', 'sportswear', 'zip up sweatshirt'],
    is_trending: true, is_featured: false, is_active: true,
    rating_avg: 4.2, rating_count: 91, created_at: '', updated_at: '',
    product_images: [
      { id: 'img-25', product_id: 'p-007', url: 'https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie front', sort_order: 0 },
      { id: 'img-26', product_id: 'p-007', url: 'https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie back', sort_order: 1 },
      { id: 'img-27', product_id: 'p-007', url: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie detail', sort_order: 2 },
      { id: 'img-28', product_id: 'p-007', url: 'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie lifestyle', sort_order: 3 },
    ],
    product_sizes: [
      { id: 's28', product_id: 'p-007', size: 'S', stock: 5 },
      { id: 's29', product_id: 'p-007', size: 'M', stock: 8 },
      { id: 's30', product_id: 'p-007', size: 'L', stock: 12 },
      { id: 's31', product_id: 'p-007', size: 'XL', stock: 7 },
      { id: 's32', product_id: 'p-007', size: 'XXL', stock: 3 },
    ],
  },
 {
    id: 'p-010', code: 'LL-HD-007', name: 'Zip-Up Track Hoodie',
    description: 'Athletic zip-up hoodie with moisture-wicking inner lining. Perfect for gym sessions or casual streetwear.',
    price: 1799, original_price: 2799, category_id: 'cat-3', brand: 'LordLook',
    tags: ['athletic', 'zip', 'sport'],
    colors: [
      { name: 'Black', hex: '#1A1A1A' },
      { name: 'Grey', hex: '#808080' },
      { name: 'Navy', hex: '#1E3A5F' },
    ],
    keywords: ['zip hoodie', 'athletic hoodie', 'gym wear', 'track hoodie', 'sportswear', 'zip up sweatshirt'],
    is_trending: true, is_featured: false, is_active: true,
    rating_avg: 4.2, rating_count: 91, created_at: '', updated_at: '',
    product_images: [
      { id: 'img-25', product_id: 'p-007', url: 'https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie front', sort_order: 0 },
      { id: 'img-26', product_id: 'p-007', url: 'https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie back', sort_order: 1 },
      { id: 'img-27', product_id: 'p-007', url: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie detail', sort_order: 2 },
      { id: 'img-28', product_id: 'p-007', url: 'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie lifestyle', sort_order: 3 },
    ],
    product_sizes: [
      { id: 's28', product_id: 'p-007', size: 'S', stock: 5 },
      { id: 's29', product_id: 'p-007', size: 'M', stock: 8 },
      { id: 's30', product_id: 'p-007', size: 'L', stock: 12 },
      { id: 's31', product_id: 'p-007', size: 'XL', stock: 7 },
      { id: 's32', product_id: 'p-007', size: 'XXL', stock: 3 },
    ],
  },

 {
    id: 'p-011', code: 'LL-HD-007', name: 'Zip-Up Track Hoodie',
    description: 'Athletic zip-up hoodie with moisture-wicking inner lining. Perfect for gym sessions or casual streetwear.',
    price: 1799, original_price: 2799, category_id: 'cat-3', brand: 'LordLook',
    tags: ['athletic', 'zip', 'sport'],
    colors: [
      { name: 'Black', hex: '#1A1A1A' },
      { name: 'Grey', hex: '#808080' },
      { name: 'Navy', hex: '#1E3A5F' },
    ],
    keywords: ['zip hoodie', 'athletic hoodie', 'gym wear', 'track hoodie', 'sportswear', 'zip up sweatshirt'],
    is_trending: true, is_featured: false, is_active: true,
    rating_avg: 4.2, rating_count: 91, created_at: '', updated_at: '',
    product_images: [
      { id: 'img-25', product_id: 'p-007', url: 'https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie front', sort_order: 0 },
      { id: 'img-26', product_id: 'p-007', url: 'https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie back', sort_order: 1 },
      { id: 'img-27', product_id: 'p-007', url: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie detail', sort_order: 2 },
      { id: 'img-28', product_id: 'p-007', url: 'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie lifestyle', sort_order: 3 },
    ],
    product_sizes: [
      { id: 's28', product_id: 'p-007', size: 'S', stock: 5 },
      { id: 's29', product_id: 'p-007', size: 'M', stock: 8 },
      { id: 's30', product_id: 'p-007', size: 'L', stock: 12 },
      { id: 's31', product_id: 'p-007', size: 'XL', stock: 7 },
      { id: 's32', product_id: 'p-007', size: 'XXL', stock: 3 },
    ],
  },

 {
    id: 'p-012', code: 'LL-HD-007', name: 'Zip-Up Track Hoodie',
    description: 'Athletic zip-up hoodie with moisture-wicking inner lining. Perfect for gym sessions or casual streetwear.',
    price: 1799, original_price: 2799, category_id: 'cat-3', brand: 'LordLook',
    tags: ['athletic', 'zip', 'sport'],
    colors: [
      { name: 'Black', hex: '#1A1A1A' },
      { name: 'Grey', hex: '#808080' },
      { name: 'Navy', hex: '#1E3A5F' },
    ],
    keywords: ['zip hoodie', 'athletic hoodie', 'gym wear', 'track hoodie', 'sportswear', 'zip up sweatshirt'],
    is_trending: true, is_featured: false, is_active: true,
    rating_avg: 4.2, rating_count: 91, created_at: '', updated_at: '',
    product_images: [
      { id: 'img-25', product_id: 'p-007', url: 'https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie front', sort_order: 0 },
      { id: 'img-26', product_id: 'p-007', url: 'https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie back', sort_order: 1 },
      { id: 'img-27', product_id: 'p-007', url: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie detail', sort_order: 2 },
      { id: 'img-28', product_id: 'p-007', url: 'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Track Hoodie lifestyle', sort_order: 3 },
    ],
    product_sizes: [
      { id: 's28', product_id: 'p-007', size: 'S', stock: 5 },
      { id: 's29', product_id: 'p-007', size: 'M', stock: 8 },
      { id: 's30', product_id: 'p-007', size: 'L', stock: 12 },
      { id: 's31', product_id: 'p-007', size: 'XL', stock: 7 },
      { id: 's32', product_id: 'p-007', size: 'XXL', stock: 3 },
    ],
  },  >>>>>>>>> disabled */
];

export const ALL_COLORS = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#1A1A1A' },
  { name: 'Navy', hex: '#1E3A5F' },
  { name: 'Olive', hex: '#556B2F' },
  { name: 'Charcoal', hex: '#36454F' },
  { name: 'Grey', hex: '#808080' },
  { name: 'Beige', hex: '#F5F5DC' },
  { name: 'Khaki', hex: '#C3B091' },
  { name: 'Red', hex: '#CC2936' },
  { name: 'Light Blue', hex: '#B0C4DE' },
  { name: 'Pink', hex: '#F4C2C2' },
  { name: 'Sky Blue', hex: '#87CEEB' },
  { name: 'Sand', hex: '#C2B280' },
  { name: 'Sage', hex: '#9DC183' },
  { name: 'Forest Green', hex: '#228B22' },
  { name: 'Heather Grey', hex: '#B6B6B6' },
  { name: 'Camel', hex: '#C19A6B' },
];

export const SEARCH_SUGGESTIONS = [
  'Classic White Essential Tee',
  'Premium Fleece Hoodie',
  'Oxford Slim-Fit Shirt',
];

export const MOCK_COUPONS: Record<string, { discount_type: 'percentage' | 'fixed'; discount_value: number; min_order_amount: number; max_discount: number; description: string }> = {
  'LORDLOOK10': { discount_type: 'percentage', discount_value: 10, min_order_amount: 4999, max_discount: 500, description: '10% off on orders above ₹4999' },
  'WELCOME20': { discount_type: 'percentage', discount_value: 20, min_order_amount: 5499, max_discount: 800, description: '20% off for new customers' },
  'FLAT200': { discount_type: 'fixed', discount_value: 200, min_order_amount: 1999, max_discount: 200, description: '₹200 flat off on orders above ₹1999' },
  'SUMMER15': { discount_type: 'percentage', discount_value: 15, min_order_amount: 4999, max_discount: 600, description: '15% summer discount' },
};