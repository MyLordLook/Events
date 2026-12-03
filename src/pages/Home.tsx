import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { MOCK_PRODUCTS } from '../lib/mockData';
import ProductCard from '../components/ProductCard';
import { EventPromotion } from '../../events/doomsday/EventPage';
import { eventArtwork, getStorefrontEventStatus, useEventClock } from '../../events/doomsday/event';

/* ── Hero slides ── */
const SLIDES = [
  {
    id: 1,
    tagline: 'Reign Your Style!',
    img: '/Banner/banner1.jpg',
    link: '/products',
  },
  {
    id: 2,
    tagline: 'Structure Meets\nSensuality',
    img: '/Banner/banner2.png',
    link: '/products?category=cat-1',
  },
  {
    id: 3,
    tagline: 'Custom Printing\nFor Your Style',
    img: '/Banner/banner3.jpg',
    link: '/products?category=cat-2',
  },
  {
    id: 4,
    tagline: 'The New Season\nCollection',
    img: '/Banner/banner4.jpg',
    link: '/products?category=cat-3',
  },
  {
    id: 5,
    tagline: 'More Fashion\n Sooner Than You Think',
    img: '/Banner/banner5.jpg',
    link: '/products',
  },
];

const EVENT_SLIDE = { id: 0, tagline: 'Avengers: Doomsday', img: eventArtwork.banner };
const SLIDES_WITH_EVENT = [EVENT_SLIDE, ...SLIDES];

const newArrivals = MOCK_PRODUCTS.slice(0, 4);

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' as const },
  }),
};

export default function Home() {
  const { search } = useLocation();
  const now = useEventClock(true);
  const slides = getStorefrontEventStatus(now, search) === 'live' ? SLIDES_WITH_EVENT : SLIDES;
  const [activeId, setActiveId] = useState(slides[0].id);
  const selected = Math.max(0, slides.findIndex((slide) => slide.id === activeId));
  const activeSlide = slides[selected];
  const isEventSlide = activeSlide.id === EVENT_SLIDE.id;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef(0);

  const step = useCallback((direction: number) => {
    setActiveId((id) => {
      const index = Math.max(0, slides.findIndex((slide) => slide.id === id));
      return slides[(index + direction + slides.length) % slides.length].id;
    });
  }, [slides]);

  const resetInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => step(1), 4500);
  }, [step]);

  useEffect(() => {
    resetInterval();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [resetInterval]);

  return (
    <div className="bg-[#FAFAF8] dark:bg-[#0f0f0f]">

      {/* ════════════════════════════════
          HERO — editorial full-bleed
      ════════════════════════════════ */}
      <section
        className="relative overflow-hidden"
        style={{ height: 'min(92vh, 700px)' }}
        onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const diff = touchStartX.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 50) { step(diff > 0 ? 1 : -1); resetInterval(); }
        }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === selected ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            <picture className="block h-full">
              {slide.id === EVENT_SLIDE.id && <source media="(max-width: 767px)" srcSet={eventArtwork.bannerMobile} />}
              <img
                src={slide.img}
                alt={slide.tagline}
                className={`w-full h-full ${slide.id === EVENT_SLIDE.id ? 'bg-[#10251e] object-contain md:object-cover md:object-[center_48%]' : 'object-cover object-top'}`}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50" />
          </div>
        ))}

        {/* Brand name top-center */}
        <div className="absolute top-0 left-0 right-0 z-20 flex justify-center pt-4 pointer-events-none">
          <span className="heading-editorial-italic text-white text-2xl sm:text-3xl opacity-90"></span>
        </div>

        {/* Bottom-left tagline */}
        <div className="absolute bottom-10 left-6 sm:left-10 z-20 pointer-events-none">
          <p className="label-upper text-white/70 mb-2">{isEventSlide ? 'Limited edition' : `— Collection ${new Date().getFullYear()}`}</p>
          <h1
            className="heading-editorial-italic text-white text-3xl sm:text-4xl md:text-5xl leading-tight max-w-xs"
            style={{ textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}
          >
            {activeSlide.tagline}
          </h1>
        </div>

        <EventPromotion placement="banner" bannerActive={isEventSlide} />

        {/* Slide arrows */}
        <button
          onClick={() => { step(-1); resetInterval(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 text-white/70 hover:text-white transition-colors"
          aria-label="Previous"
        >
          <ChevronLeft size={20} strokeWidth={1.5} />
        </button>
        <button
          onClick={() => { step(1); resetInterval(); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 text-white/70 hover:text-white transition-colors"
          aria-label="Next"
        >
          <ChevronRight size={20} strokeWidth={1.5} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              aria-label={`Show banner ${i + 1}`}
              aria-current={i === selected ? 'true' : undefined}
              onClick={() => { setActiveId(slide.id); resetInterval(); }}
              className={`transition-all duration-300 ${i === selected ? 'w-6 h-px bg-white' : 'w-2 h-px bg-white/40'}`}
            />
          ))}
        </div>
      </section>

      {/* ════════════════════════════════
          INTRODUCTION — pull quote
      ════════════════════════════════ */}
      <motion.section
        className="py-16 sm:py-20 px-5 sm:px-8 max-w-2xl mx-auto text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
      >
        <p className="label-upper text-[#888888] mb-6">Introduction</p>
        <blockquote className="serif-italic text-xl sm:text-2xl md:text-3xl text-[#1a1a1a] dark:text-[#f0ede8] leading-relaxed">
          "When timeless art meets contemporary expression"
        </blockquote>
        <p className="sans-light text-xs text-[#888888] mt-5 leading-relaxed max-w-md mx-auto">
          LordLook creates premium everyday essentials defined by refined silhouettes, elevated comfort, and carefully selected materials. Our collections pair quality craftsmanship with distinctive graphic narratives drawing inspiration from art, history, culture, and the world around us.
 
          From premium fabrics to thoughtfully developed prints, every piece is designed to be more than clothing; a wearable expression of character, story, and style.
        </p>
      </motion.section>

      {/* ════════════════════════════════
          NEW ARRIVALS — asymmetric grid
      ════════════════════════════════ */}
      <section className="px-5 sm:px-8 max-w-7xl mx-auto pb-16">
        <motion.div
          className="flex items-baseline justify-between mb-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUp}
        >
          <h2 className="heading-editorial text-2xl sm:text-3xl text-[#1a1a1a] dark:text-[#f0ede8]">New Arrivals</h2>
          <div className="flex items-center gap-6 text-[#888888]">
            <Link to="/products" className="label-upper text-[10px] hover:text-[#1a1a1a] dark:hover:text-[#f0ede8] transition-colors flex items-center gap-1">
              Filter <span className="ml-1">—</span>
            </Link>
            <Link to="/products" className="label-upper text-[10px] hover:text-[#1a1a1a] dark:hover:text-[#f0ede8] transition-colors">
              View All
            </Link>
          </div>
        </motion.div>

        {/* Masonry 2-col layout matching reference */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {/* Left col: first product tall, third product normal */}
          <div className="flex flex-col gap-4 sm:gap-6">
            {newArrivals.slice(0, 1).map((p, i) => (
              <motion.div
                key={p.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
              >
                <ProductCard product={p} variant="tall" />
              </motion.div>
            ))}
            {newArrivals.slice(2, 3).map((p, i) => (
              <motion.div
                key={p.id}
                custom={i + 2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
          {/* Right col: second product normal, fourth product tall */}
          <div className="flex flex-col gap-4 sm:gap-6 pt-12">
            {newArrivals.slice(1, 2).map((p, i) => (
              <motion.div
                key={p.id}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
            {newArrivals.slice(3, 4).map((p, i) => (
              <motion.div
                key={p.id}
                custom={i + 3}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
              >
                <ProductCard product={p} variant="tall" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          EDITORIAL BANNER — Solitude & Form
      ════════════════════════════════ */}
      <motion.section
        className="relative overflow-hidden"
        style={{ height: 'min(55vh, 420px)' }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
      >
        <img
          src="/Banner/banner6.png"
          alt="Editorial"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="label-upper text-white/50 mb-3">The Collection</p>
          <h2 className="heading-editorial-italic text-white text-4xl sm:text-5xl md:text-6xl">Solitude &amp; Form</h2>
          <p className="sans-light text-white/60 text-sm mt-3">Unworn threads of memory</p>
          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-2 px-6 py-2.5 border border-white/40 text-white text-xs tracking-widest uppercase font-light hover:bg-white/10 transition-all"
          >
            Explore Collection
          </Link>
        </div>
      </motion.section>

      {/* ════════════════════════════════
          EDITORIAL FEATURE — full-width
      ════════════════════════════════ */}

      {/* ════════════════════════════════ 
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 items-end"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUp}
        >
          <div className="overflow-hidden group">
            <img
              src="https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Responsible Sourcing"
              className="w-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
              style={{ aspectRatio: '3/4' }}
              loading="lazy"
            />
          </div>
          <div className="pb-4">
            <p className="label-upper text-[9px] text-[#888888] mb-4">Our Commitment</p>
            <h3 className="heading-editorial text-2xl sm:text-3xl text-[#1a1a1a] dark:text-[#f0ede8] mb-4 leading-snug">
              Responsible Sourcing &amp; Craftsmanship
            </h3>
            <p className="sans-light text-sm text-[#888888] leading-relaxed mb-6">
              We work with artisan producers across India committed to ethical practices, fair wages, and environmental responsibility.
            </p>
            <Link
              to="/about"
              className="label-upper text-[10px] text-[#1a1a1a] dark:text-[#f0ede8] hover:opacity-50 transition-opacity flex items-center gap-2"
            >
              Read More →
            </Link>
          </div>
        </motion.div>
      </section> 
      ════════════════════════════════ */}

      {/* ════════════════════════════════
          BULK ORDERS CTA
      ════════════════════════════════ */}
      <motion.section
        className="bg-[#1a1a1a] dark:bg-[#111] py-16 px-5 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={fadeUp}
      >
        <p className="label-upper text-[#888888] mb-4">For business</p>
        <h2 className="heading-editorial text-2xl sm:text-3xl text-[#f0ede8] mb-8">
          For Customized &amp; Bulk Orders
        </h2>
        <a
          href="https://wa.me/919497160097?text=Hi%20LordLook%2C%20I%20want%20to%20place%20a%20bulk%20order"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-3.5 bg-[#f0ede8] text-[#1a1a1a] text-xs tracking-widest uppercase font-light hover:bg-white active:scale-95 transition-all duration-200"
        >
          <MessageCircle size={16} className="text-green-700" strokeWidth={1.5} />
          Connect with us on WhatsApp
        </a>
      </motion.section>
    </div>
  );
}
