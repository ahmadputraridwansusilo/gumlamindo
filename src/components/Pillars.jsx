import { FaSeedling, FaGlobeAsia, FaHandshake } from 'react-icons/fa';
import { FadeIn } from './FadeIn';
import { SectionTag, SectionTitle, Divider } from './ui';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [FaSeedling, FaGlobeAsia, FaHandshake];

export default function Pillars() {
  const { t } = useLanguage();

  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center max-w-xl mx-auto mb-14">
          <SectionTag className="text-brand-mid">{t.pillars.tag}</SectionTag>
          <SectionTitle className="text-brand-dark">{t.pillars.title}</SectionTitle>
          <Divider className="mx-auto" />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.pillars.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <FadeIn key={item.title} delay={i * 120}>
                <div className="bg-cream rounded-lg p-8 border-t-4 border-brand-mid hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300">
                  <div className="w-14 h-14 rounded-full bg-brand-dark flex items-center justify-center mb-6">
                    <Icon className="text-gold text-xl" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-brand-dark mb-3">{item.title}</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
