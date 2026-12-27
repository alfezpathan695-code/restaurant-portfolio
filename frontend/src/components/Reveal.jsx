import { useEffect, useRef } from 'react';

export default function Reveal({ as: Element = 'div', direction = 'up', delay = 0, children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle('is-visible', entry.isIntersecting);
    }, { threshold: 0.1 });
    element.classList.add('reveal-ready');
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.classList.remove('reveal-ready', 'is-visible');
    };
  }, []);

  return <Element ref={ref} data-reveal={direction} style={{ '--reveal-delay': `${delay}ms` }} {...props}>{children}</Element>;
}
