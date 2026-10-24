import { useEffect, useRef, useState } from 'react';

export function useExperienceStack(count: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const scroller = document.getElementById('root');
    const stage = track?.querySelector<HTMLElement>('.experience-stack-stage');
    if (!track || !stage || !scroller) return;
    const cards = Array.from(stage.children) as HTMLElement[];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const update = () => {
      frame = 0;
      const step = scroller.clientHeight * 0.9;
      const top = parseFloat(getComputedStyle(stage).top);
      // The track's height stays independent of cards opening and closing.
      track.style.height = `${stage.clientHeight + (count - 1) * step}px`;
      const distance = scroller.getBoundingClientRect().top + top - track.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(count - 1, distance / step));
      setActiveIndex(Math.round(progress));

      cards.forEach((card, index) => {
        const covered = Math.max(0, Math.min(1, progress - index));
        const y = Math.max(0, index - progress) * (stage.clientHeight + 32);
        card.style.transform = reducedMotion.matches ? 'none' : `translateY(${y}px) scale(${1 - covered * 0.025})`;
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(scroller);
    observer.observe(stage);
    scroller.addEventListener('scroll', schedule, { passive: true });
    reducedMotion.addEventListener('change', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scroller.removeEventListener('scroll', schedule);
      reducedMotion.removeEventListener('change', schedule);
    };
  }, [count]);

  return { trackRef, activeIndex };
}
