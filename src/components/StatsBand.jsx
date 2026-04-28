import { FadeIn } from './FadeIn';
import { useLanguage } from '../context/LanguageContext';

export default function StatsBand() {
  const { t } = useLanguage();

  return (
    <section id="stats" className="bg-brand-dark py-16 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
        {t.stats.map((stat, i) => (
          <FadeIn key={stat.label} delay={i * 120}>
            <div className="text-5xl font-serif font-bold text-gold-light leading-none mb-2">
              {stat.value}
            </div>
            <div className="text-white/70 text-xs font-medium tracking-widest uppercase">
              {stat.label}
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
