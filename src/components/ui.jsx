export function SectionTag({ children, className = '' }) {
  return (
    <p className={`text-xs font-semibold tracking-widest uppercase mb-3 ${className}`}>
      {children}
    </p>
  );
}

export function SectionTitle({ children, className = '' }) {
  return (
    <h2 className={`font-serif text-3xl md:text-4xl font-bold leading-tight mb-4 ${className}`}>
      {children}
    </h2>
  );
}

export function Divider({ className = '' }) {
  return <div className={`w-14 h-0.5 bg-gold mb-5 ${className}`} />;
}
