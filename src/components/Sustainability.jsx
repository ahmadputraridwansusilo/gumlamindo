import { FaSeedling, FaRecycle, FaUsers, FaAward, FaCheck } from 'react-icons/fa';
import { FadeIn } from './FadeIn';
import { SectionTag, SectionTitle, Divider } from './ui';
import { useLanguage } from '../context/LanguageContext';
import { images } from '../config/images';

const ICONS = [FaSeedling, FaRecycle, FaUsers, FaAward];

export default function Sustainability() {
  const { t } = useLanguage();

  return (
    <section id="sustainability" className="bg-cream py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <FadeIn direction="left">
          <SectionTag className="text-brand-mid">{t.sustainability.tag}</SectionTag>
          <SectionTitle className="text-brand-dark">{t.sustainability.title}</SectionTitle>
          <Divider />
          <p className="text-neutral-500 text-[0.95rem] leading-relaxed mb-8">
            {t.sustainability.desc}
          </p>

          <ul className="space-y-5">
            {t.sustainability.items.map((item, i) => {
              const Icon = ICONS[i];
              return (
                <li key={item.title} className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-full bg-brand-mid flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="text-white text-sm" />
                  </div>
                  <div>
                    <strong className="block text-brand-dark font-semibold text-sm mb-0.5">{item.title}</strong>
                    <p className="text-neutral-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </FadeIn>

        {/* Image */}
        <FadeIn direction="right">
          <img
            src={images.sustainability}
            alt="Sustainable agriculture"
            className="rounded-lg w-full aspect-[4/3] object-cover shadow-xl"
            loading="lazy"
          />
        </FadeIn>
      </div>
    </section>
  );
}
