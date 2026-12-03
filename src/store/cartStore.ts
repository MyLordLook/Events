import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { eventSizeStock, isEventProduct, isEventSaleClosed } from '../../events/doomsday/event';
import { LocalCartItem, Product, ProductImage } from '../types';

function eventQuantityAllowed(items: LocalCartItem[], product: Product, size: string, color: string, quantity: number) {
  if (!isEventProduct(product)) return true;
  const otherColours = items.filter((item) => item.product.id === product.id && item.size === size && item.color !== color)
    .reduce((sum, item) => sum + item.quantity, 0);
  return !isEventSaleClosed(product) && quantity + otherColours <= eventSizeStock(product, size);
}

interface CartState {
  items: LocalCartItem[];
  coupon: string;
  discount: number;
  addItem: (product: Product & { product_images?: ProductImage[] }, size: string, color: string) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, qty: number) => void;
  clearCart: () => void;
  setCoupon: (code: string, discount: number) => void;
  clearCoupon: () => void;
  totalItems: () => number;
  subtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: '',
      discount: 0,
      addItem: (product, size, color) => {
        const items = get().items;
        const existing = items.find(
          (i) => i.product.id === product.id && i.size === size && i.color === color
        );
        if (!eventQuantityAllowed(items, product, size, color, (existing?.quantity ?? 0) + 1)) return;
        if (existing) {
          set({
            items: items.map((i) =>
              i.product.id === product.id && i.size === size && i.color === color
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          });
        } else {
          set({ items: [...items, { product, size, color, quantity: 1 }] });
        }
      },
      removeItem: (productId, size, color) => {
        set({
          items: get().items.filter(
            (i) => !(i.product.id === productId && i.size === size && i.color === color)
          ),
        });
      },
      updateQuantity: (productId, size, color, qty) => {
        if (qty <= 0) {
          get().removeItem(productId, size, color);
          return;
        }
        const items = get().items;
        const existing = items.find((i) => i.product.id === productId && i.size === size && i.color === color);
        if (existing && qty > existing.quantity && !eventQuantityAllowed(items, existing.product, size, color, qty)) return;
        set({
          items: items.map((i) =>
            i.product.id === productId && i.size === size && i.color === color
              ? { ...i, quantity: qty }
              : i
          ),
        });
      },
      clearCart: () => set({ items: [], coupon: '', discount: 0 }),
      setCoupon: (code, discount) => set({ coupon: code, discount }),
      clearCoupon: () => set({ coupon: '', discount: 0 }),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: () =>
        get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    }),
    { name: 'lordlook-cart' }
  )
);
