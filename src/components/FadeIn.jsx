import { useInView } from '../hooks/useInView';

export function FadeIn({ children, className = '', delay = 0, direction = 'up' }) {
  const { ref, inView } = useInView();

  const initial = {
    up:    'opacity-0 translate-y-6',
    left:  'opacity-0 -translate-x-6',
    right: 'opacity-0 translate-x-6',
    none:  'opacity-0',
  }[direction];

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-x-0 translate-y-0' : initial} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
