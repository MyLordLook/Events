import { useEffect, useState } from 'react';
import { MOCK_PRODUCTS } from '../lib/mockData';

export const eventPath = '/events/doomsday';
export const eventDeadline = Date.parse('2026-12-11T00:00:00+05:30');

// Add, remove, or enable event cards here. A matching active catalog SKU supplies price and stock.
const eventDesigns = [
  { sku: 'LL-001', name: 'Doomsday T-shirt', image: '/events/doomsday/Front.jpeg' },
  // { sku: 'LL-002', name: 'Design 02', image: '/Products/PD2/PD2-1.png' },
  // { sku: 'LL-003', name: 'Design 03', image: '/Products/PD3/PD3-1.png' },
  // { sku: 'LL-004', name: 'Design 04', image: '/Products/PD4/PD4-1.png' },
  // { sku: 'LL-005', name: 'Design 05', image: '/Products/PD5/PD5-1.png' },
  // { sku: 'LL-006', name: 'Design 06', image: '/Products/PD6/PD6-1.png' },
  // { sku: 'LL-007', name: 'Design 07', image: '/Products/PD7/PD7-1.png' },
  // { sku: 'LL-008', name: 'Design 08', image: '/Products/PD8/PD8-1.png' },
];

export const eventDesignCards = eventDesigns.map((design) => ({
  ...design,
  product: MOCK_PRODUCTS.find((product) => product.is_active && product.code === design.sku),
}));

export const eventProducts = eventDesignCards.flatMap(({ product }) => product ? [product] : []);

// Artwork files live under public/. Keep these paths relative to the site root.
export const eventArtwork = {
  banner: '/events/doomsday/Theme.jpeg',
  overlay: '/events/doomsday/overlay-icon.png',
  hero: '/events/doomsday/Theme.jpeg',
};

// Set false to open the page immediately. See EVENT-MAINTENANCE.md for GIF references.
export const playEventTransition = true;

export const eventHasStock = eventProducts.some(
  (product) => product.product_sizes?.some((size) => size.stock > 0),
);

export function isEventSaleClosed(product: { id: string; code: string }, now = Date.now()) {
  const code = MOCK_PRODUCTS.find((entry) => entry.id === product.id)?.code ?? product.code;
  return /^LL-0\d{2}$/.test(code) && now >= eventDeadline;
}

export type EventStatus = 'live' | 'sold-out' | 'ended';

export function getEventStatus(now: number, hasStock: boolean): EventStatus {
  if (now >= eventDeadline) return 'ended';
  return hasStock ? 'live' : 'sold-out';
}

export function getStorefrontEventStatus(now: number, search: string): EventStatus {
  const preview = import.meta.env.DEV ? new URLSearchParams(search).get('preview') : null;
  return preview === 'ended'
    ? 'ended'
    : getEventStatus(now, preview !== 'sold-out' && (!eventProducts.length || eventHasStock));
}

export function useEventClock(active: boolean) {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [active]);

  return now;
}

export function formatEventTime(now: number) {
  const seconds = Math.max(0, Math.ceil((eventDeadline - now) / 1000));
  const days = Math.floor(seconds / 86400);
  const clock = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
    .map((part) => String(part).padStart(2, '0'))
    .join(':');

  return `${days}d ${clock}`;
}
