import { useEffect, useRef } from 'react';

type Scene = (context: CanvasRenderingContext2D) => (seconds: number) => void;

// Freeze elapsed time offscreen so the scene resumes at the same pose.
export function useCanvasScene(create: Scene) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext('2d');
    if (!context) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let paint: ReturnType<Scene> | undefined;
    let frame = 0, last = 0, elapsed = 0;
    let visible = false;

    function tick(now: number) {
      if (now - last >= 1000 / 30 - 1) {
        elapsed += Math.min(now - last, 100) / 1000;
        paint?.(elapsed);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      paint ??= create(context!);
      paint(elapsed);
      last = performance.now();
      if (!motion.matches) frame = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { rootMargin: '120px' });
    observer.observe(canvas);
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', update);
    };
  }, [create]);
  return ref;
}
