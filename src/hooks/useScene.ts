import { useEffect, useRef } from 'react';

export const clamp = (p: number) => Math.min(1, Math.max(0, p));
export function smooth(p: number) {
  const t = clamp(p);
  return t * t * (3 - 2 * t);
}

// The child stays still for the scroll distance supplied by the parent.
// Update only visible scenes, without re-rendering React on every frame.
export function useScene(paint?: (root: HTMLElement, p: number) => void) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const stage = root.firstElementChild as HTMLElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const render = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const travel = rect.height - stage.offsetHeight;
      const progress = travel < 1 || reduced.matches ? 1 : clamp(-rect.top / travel);
      root.style.setProperty('--p', String(progress));
      paint?.(root,progress);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(render); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener('scroll',queue,{passive:true});
      else window.removeEventListener('scroll',queue);
      queue();
    }, { rootMargin:'150px' });
    observer.observe(root);
    const resize = new ResizeObserver(queue);
    resize.observe(root);
    resize.observe(stage);
    reduced.addEventListener('change',queue);
    render();
    return () => {
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener('scroll',queue);
      reduced.removeEventListener('change',queue);
      cancelAnimationFrame(frame);
    };
  }, [paint]);
  return ref;
}
