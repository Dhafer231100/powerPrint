import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

interface UseAnimatedCounterOptions {
  end: number;
  duration?: number;
  startOnView?: boolean;
  suffix?: string;
  prefix?: string;
}

export function useAnimatedCounter({
  end,
  duration = 2000,
  startOnView = true,
  suffix = '',
  prefix = ''
}: UseAnimatedCounterOptions) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  useEffect(() => {
    if (!startOnView || inView) {
      let startTime: number | null = null;
      const startValue = 0;
      const endValue = end;

      const animate = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function (easeOutCubic)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentCount = Math.floor(startValue + (endValue - startValue) * easeOut);

        setCount(currentCount);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [end, duration, inView, startOnView]);

  return {
    ref,
    displayValue: `${prefix}${count}${suffix}`
  };
}
