import { useEffect } from 'react';
import { assetPath } from './products';

export default function EventLoader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 150 : 3650);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="doom-loader" role="status" aria-label="Opening the event">
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={`${assetPath}/loader-still.webp`} />
        <img src={`${assetPath}/loader.webp`} alt="" />
      </picture>
    </div>
  );
}
