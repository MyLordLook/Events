import { useEffect, useState } from 'react';
import './Loader.css';

/**
 * Loading screen shown on initial app load or when entering the event.
 *
 * Site GIF: public/Loading_Gif/sign1.gif
 * Event: CSS transition for viewport coverage and reliable replay.
 * Optional GIF sources: /events/doomsday/crown-loader.gif (light)
 * and /events/doomsday/crown-loader-dark.gif (dark). See EVENT-MAINTENANCE.md.
 */
export default function Loader({ event = false, onComplete }: { event?: boolean; onComplete?: () => void }) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = onComplete ? undefined : setTimeout(() => setFading(true), 1400);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1800);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-white dark:bg-gray-950 flex items-center justify-center transition-opacity duration-[400ms] motion-reduce:transition-none ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {event && <div aria-hidden="true" className="event-loader-fog absolute inset-0" />}
      <img
        src={event ? '/events/doomsday/crown-loader.webp' : '/Loading_Gif/sign1.gif'}
        alt="Loading"
        className={`${event ? 'event-loader-crown relative w-[min(88vw,390px)]' : 'w-40'} h-auto object-contain select-none pointer-events-none`}
        draggable={false}
      />
    </div>
  );
}