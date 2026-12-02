import { useCallback, useState } from 'react';
import type { MouseEvent } from 'react';
import { Link, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import Loader from '../components/Loader';
import './EventPromotion.css';
import { eventArtwork, eventDesignCards, eventProducts, eventPath, formatEventTime, getStorefrontEventStatus, playEventTransition, useEventClock } from './event';

export function EventPromotion({ placement, bannerActive = false }: { placement: 'banner' | 'bubble'; bannerActive?: boolean }) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [entering, setEntering] = useState(false);
  const openEvent = useCallback(() => {
    setEntering(false);
    window.scrollTo(0, 0);
    navigate(eventPath, { state: { eventTransitionPlayed: true } });
  }, [navigate]);

  const startTransition = (click: MouseEvent<HTMLAnchorElement>) => {
    if (!playEventTransition || click.button !== 0 || click.metaKey || click.ctrlKey || click.shiftKey || click.altKey) return;
    click.preventDefault();
    setEntering(true);
  };
  const isBanner = placement === 'banner';
  const visible = isBanner ? bannerActive : pathname === '/' || pathname === '/products';
  const now = useEventClock(visible);
  if (entering) return <Loader event onComplete={openEvent} />;
  if (!visible || getStorefrontEventStatus(now, search) !== 'live') return null;

  if (isBanner) {
    return (
      <Link
        to={eventPath}
        onClick={startTransition}
        aria-label="View the Avengers: Doomsday collection"
        className="absolute inset-0 z-20 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
      />
    );
  }

  return (
    <Link
      to={eventPath}
      onClick={startTransition}
      aria-label="View the event collection"
      className="event-overlay-hit-area fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-3 z-30 w-24 focus-visible:brightness-125 sm:w-28 md:bottom-5"
    >
      <img src={eventArtwork.overlay} alt="" width="192" height="259" className="block h-auto w-full" />
      <span className="absolute left-1/2 top-[59%] -translate-x-1/2 whitespace-nowrap rounded-sm bg-black/90 px-1 font-mono text-[10px] font-semibold leading-4 tabular-nums text-white" aria-hidden="true">
        {formatEventTime(now)}
      </span>
    </Link>
  );
}

export default function EventPage() {
  const [shirtView, setShirtView] = useState<'front' | 'back'>('front');
  const { search, state } = useLocation();
  const transitionPlayed = useNavigationType() === 'PUSH' && state?.eventTransitionPlayed === true;
  const now = useEventClock(true);
  const status = getStorefrontEventStatus(now, search);

  return (
    <article className="bg-[#0c100e] pt-16 text-[#ece9dc]">
      {playEventTransition && !transitionPlayed && <Loader event />}
      {status !== 'ended' && (
        <nav aria-label="Event sections" className="flex flex-wrap gap-6 border-b border-white/15 px-6 py-4 text-sm sm:px-12">
          <a href="#collection">Collection</a>
        </nav>
      )}
      <section className="relative isolate flex min-h-[29rem] items-center overflow-hidden px-6 py-12 sm:px-12">
        <img src={eventArtwork.hero} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_48%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
        <div>
          <p className="mb-5 text-xs uppercase tracking-widest">Avengers: Doomsday · Limited Edition</p>
          <h1 className="max-w-3xl text-5xl font-black uppercase leading-none sm:text-8xl">The world is his.</h1>
          <p className="mt-3 text-lg uppercase tracking-widest">Dress accordingly.</p>
          <p className="mt-6 text-sm">Sales close at <time dateTime="2026-12-11T00:00:00+05:30">12:00 a.m. IST, 11 December 2026</time>.</p>
          {status === 'live' ? (
            <a href="#collection" className="mt-5 inline-block bg-[#e4e1d2] px-5 py-3 text-sm font-semibold text-[#101612]">{eventProducts.length ? 'Shop the collection' : 'View the collection'}</a>
          ) : (
            <p className="mt-5 text-xl font-semibold" role="status">{status === 'ended' ? 'Event ended' : 'Sold out'}</p>
          )}
        </div>
      </section>
      {status !== 'ended' && (
        <section id="collection" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-12 sm:px-12">
          <h2 className="mb-3 text-3xl font-bold">The collection</h2>
          {!eventProducts.length && (
            <p className="mb-6 text-sm text-[#bbc6be]">Collection preview · Prices and availability pending.</p>
          )}
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {eventDesignCards.map((design) => (
              <li key={design.sku}>
                <img
                  src={design.sku === 'LL-001' && shirtView === 'back' ? '/events/doomsday/Back.jpeg' : design.product?.product_images?.[0]?.url ?? design.image}
                  alt={design.sku === 'LL-001' ? `Doomsday T-shirt, ${shirtView} view` : ''}
                  loading="lazy"
                  className="aspect-[4/5] w-full bg-[#222a25] object-cover"
                />
                {design.sku === 'LL-001' && (
                  <div role="group" aria-label="Doomsday T-shirt views" className="mt-2 flex gap-2">
                    {(['front', 'back'] as const).map((view) => (
                      <button
                        key={view}
                        type="button"
                        aria-pressed={shirtView === view}
                        onClick={() => setShirtView(view)}
                        className="min-h-11 border border-white/30 px-3 text-sm capitalize aria-pressed:bg-[#e4e1d2] aria-pressed:text-[#101612]"
                      >
                        {view}
                      </button>
                    ))}
                  </div>
                )}
                <h3 className="mt-3 font-semibold">{design.name}</h3>
                <p className="text-sm text-[#bbc6be]">{design.sku}</p>
                <p className="text-sm text-[#bbc6be]">XS, S, M, L, XL, XXL</p>
                <p className="mt-1 text-sm">{status === 'sold-out' || (design.product && !design.product.product_sizes?.some((size) => size.stock > 0))
                  ? 'Sold out'
                  : design.product
                    ? <Link to={`/products/${design.product.id}`} className="underline">View product · ₹{design.product.price.toLocaleString('en-IN')}</Link>
                    : 'Price pending'}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
