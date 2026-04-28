import { FaArrowRight } from 'react-icons/fa';
import { FadeIn } from './FadeIn';
import { SectionTag, SectionTitle, Divider } from './ui';
import { useLanguage } from '../context/LanguageContext';
import { images } from '../config/images';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-cream py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <FadeIn direction="left">
          <div className="relative">
            <img
              src={images.about}
              alt="Sustainable farming"
              className="rounded-lg w-full aspect-[4/3] object-cover shadow-xl"
              loading="lazy"
            />
          </div>
        </FadeIn>

        {/* Text */}
        <FadeIn direction="right">
          <SectionTag className="text-brand-mid">{t.about.tag}</SectionTag>
          <SectionTitle className="text-brand-dark">{t.about.title}</SectionTitle>
          <Divider />
          <p className="text-neutral-500 leading-relaxed text-[0.95rem] mb-5">{t.about.desc1}</p>
          <p className="text-neutral-500 leading-relaxed text-[0.95rem] mb-8">{t.about.desc2}</p>
          <a
            href="#businesses"
            className="inline-flex items-center gap-2 bg-gold text-brand-dark font-semibold text-sm px-7 py-3.5 rounded hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 shadow"
          >
            {t.about.cta}
            <FaArrowRight className="text-xs" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
