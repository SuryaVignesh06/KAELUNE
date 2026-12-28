import { useEffect, useState } from 'react';

export type NavPolarity = 'dark' | 'light';

export function useSurfacePolarity(routeKey: string) {
  const [polarity, setPolarity] = useState<NavPolarity>('dark');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sample = () => {
      const y = window.scrollY;
      setScrolled(y > 16);

      const probeY = 34;
      const sections = document.querySelectorAll<HTMLElement>('[data-surface]');
      let matched: string | null = null;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          matched = section.getAttribute('data-surface');
          break;
        }
      }

      if (!matched && sections.length > 0) {
        matched = sections[0].getAttribute('data-surface');
      }

      if (matched === 'dark' || matched === 'dark-elevated') {
        setPolarity('dark');
      } else {
        setPolarity('light');
      }
    };

    const rafSample = () => {
      window.requestAnimationFrame(sample);
    };

    const observer = new IntersectionObserver(rafSample, {
      rootMargin: '-32px 0px -85% 0px',
      threshold: [0, 0.1, 0.5, 1],
    });

    const observeAll = () => {
      observer.disconnect();
      document.querySelectorAll('[data-surface]').forEach((el) => observer.observe(el));
      sample();
    };

    const timer = window.setTimeout(observeAll, 40);
    observeAll();
    window.addEventListener('scroll', rafSample, { passive: true });
    window.addEventListener('resize', rafSample, { passive: true });

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener('scroll', rafSample);
      window.removeEventListener('resize', rafSample);
    };
  }, [routeKey]);

  return { polarity, scrolled };
}
