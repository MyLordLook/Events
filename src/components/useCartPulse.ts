import { useEffect, useRef } from 'react';

export function useCartPulse(count: number) {
  const icon = useRef<HTMLSpanElement>(null);
  const previousCount = useRef(count);

  useEffect(() => {
    const added = count > previousCount.current;
    previousCount.current = count;
    if (!added || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const pulse = icon.current?.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.42)', offset: 0.42 }, { transform: 'scale(1)' }],
      { duration: 420, easing: 'ease-in-out' },
    );
    return () => pulse?.cancel();
  }, [count]);

  return icon;
}
