import { useEffect, useRef } from 'react';

/** A luz acompanha apenas dispositivos com mouse e movimento habilitado. */
export const usePointerLight = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      element.style.removeProperty('--light-x');
      element.style.removeProperty('--light-y');
    };
    const move = (event: PointerEvent) => {
      if (!media.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = element.getBoundingClientRect();
        element.style.setProperty('--light-x', `${event.clientX - bounds.left}px`);
        element.style.setProperty('--light-y', `${event.clientY - bounds.top}px`);
      });
    };
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', reset);
    media.addEventListener('change', reset);
    return () => {
      reset();
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', reset);
      media.removeEventListener('change', reset);
    };
  }, []);

  return ref;
};
