import { useEffect, useState } from 'react';
import { assetPath, eventProducts, stockConfigured } from './products';

export const eventEnabled = true;
export const eventPath = '/events/doomsday';
export const eventDeadline = Date.parse('2026-12-11T00:00:00+05:30');
export const playEventTransition = true;

// Update event artwork filenames here. Assets are published with the event folder.
export const eventArtwork = {
  banner: `${assetPath}/homepage.webp`,
  bannerMobile: `${assetPath}/homepage-mobile.webp`,
  overlay: `${assetPath}/overlay.webp`,
  hero: `${assetPath}/hero.webp`,
  heroMobile: `${assetPath}/hero-mobile.webp`,
  bottom: `${assetPath}/bottom.webp`,
};

export const eventHasStock = eventProducts.some(
  (product) => product.product_sizes?.some((size) => size.stock > 0),
);

export function isEventProduct(product: { id: string; code: string }) {
  return eventProducts.some(({ id, code }) => id === product.id || code === product.code);
}

export function eventSizeStock(product: { id: string; code: string }, size: string) {
  return eventProducts.find(({ id, code }) => id === product.id || code === product.code)
    ?.product_sizes?.find((variant) => variant.size === size)?.stock ?? 0;
}

export function isEventSaleClosed(product: { id: string; code: string }, now = Date.now()) {
  return isEventProduct(product) && (!eventEnabled || now >= eventDeadline);
}

export function getStorefrontEventStatus(now: number, search: string) {
  const preview = import.meta.env.DEV ? new URLSearchParams(search).get('preview') : null;
  if (!eventEnabled || preview === 'ended' || now >= eventDeadline) return 'ended';
  if (preview === 'sold-out' || (stockConfigured && !eventHasStock)) return 'sold-out';
  return 'live';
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
  const remaining = Math.max(0, Math.ceil((eventDeadline - now) / 1000));
  return [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60]
    .map((part) => String(part).padStart(2, '0')).join(':');
}
