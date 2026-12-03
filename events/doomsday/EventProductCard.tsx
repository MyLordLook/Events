import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../src/types';
import { useCartStore } from '../../src/store/cartStore';
import { isEventSaleClosed } from './event';

const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

export default function EventProductCard({ product, live }: { product: Product; live: boolean }) {
  const images = product.product_images ?? [];
  const variants = product.product_sizes ?? [];
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef(0);
  const [photo, setPhoto] = useState(0);
  const [size, setSize] = useState('');
  const colour = product.colors[0];
  const [notice, setNotice] = useState('');
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const available = (value: string) => {
    const stock = variants.find((variant) => variant.size === value)?.stock ?? 0;
    const inBag = items.filter((item) => item.product.id === product.id && item.size === value)
      .reduce((sum, item) => sum + item.quantity, 0);
    return stock - inBag;
  };
  const canBuy = live && variants.some((variant) => variant.stock > 0);
  const stepPhoto = (direction: number) => setPhoto((index) => (index + direction + images.length) % images.length);

  useEffect(() => {
    const gallery = dialog.current;
    return () => { if (gallery?.open) gallery.close(); };
  }, []);

  return (
    <li className="doom-product">
      {images.length > 0 && (
        <button type="button" className="doom-photo" aria-label={`View ${product.name} photos`} onClick={() => { setPhoto(0); dialog.current?.showModal(); }}>
          <img src={images[0].url} alt={images[0].alt} width="940" height="1174" loading="lazy" />
        </button>
      )}
      <h3>{product.name}</h3>
      <p className="doom-price"><del>{rupees(product.original_price)}</del> <strong>{rupees(product.price)}</strong></p>
      {colour && (
        <p className="doom-colour">
          <span aria-hidden="true" style={{ backgroundColor: colour.hex }} />
          {colour.name}
        </p>
      )}
      {canBuy ? (
        <form onSubmit={(event) => {
          event.preventDefault();
          if (isEventSaleClosed(product)) { setNotice('Event sales have ended.'); return; }
          if (!size || !colour || available(size) < 1) { setNotice('Choose an available size.'); return; }
          addItem(product, size, colour.name);
          setNotice('Added to bag.');
        }}>
          <label>Size
            <select value={size} onChange={(event) => setSize(event.target.value)} required>
              <option value="">Select size</option>
              {variants.map((variant) => <option key={variant.id} value={variant.size} disabled={available(variant.size) < 1}>{variant.size}{available(variant.size) < 1 ? ' — unavailable' : ''}</option>)}
            </select>
          </label>
          <button className="doom-action" type="submit" disabled={!size || !colour || available(size) < 1}>Add to Bag</button>
          <p role="status">{notice} {notice === 'Added to bag.' && <Link to="/cart">View bag</Link>}</p>
        </form>
      ) : <p>{live ? 'Currently unavailable' : 'Sold out'}</p>}
      {images.length > 0 && (
        <dialog
          ref={dialog}
          className="doom-gallery"
          aria-label={`${product.name} photo gallery`}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') stepPhoto(-1);
            if (event.key === 'ArrowRight') stepPhoto(1);
          }}
          onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
          onTouchEnd={(event) => {
            const distance = touchStart.current - event.changedTouches[0].clientX;
            if (Math.abs(distance) > 40) stepPhoto(distance > 0 ? 1 : -1);
          }}
          onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}
        >
          <button type="button" className="doom-gallery-close" aria-label="Close gallery" onClick={() => dialog.current?.close()}>×</button>
          <img src={images[photo].url} alt={images[photo].alt} loading="lazy" />
          <div className="doom-gallery-controls">
            <button type="button" aria-label="Previous photo" onClick={() => stepPhoto(-1)}>‹</button>
            <span aria-live="polite">{photo === 0 ? 'Back view' : 'Front view'}</span>
            <button type="button" aria-label="Next photo" onClick={() => stepPhoto(1)}>›</button>
          </div>
        </dialog>
      )}
    </li>
  );
}
