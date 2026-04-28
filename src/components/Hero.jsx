import { FaArrowRight, FaChevronDown } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { images } from '../config/images';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${images.hero})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/90 via-brand-dark/75 to-black/60" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-20 w-full">
        <div className="max-w-2xl">
          <span className="inline-block bg-gold text-brand-dark text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
            {t.hero.tag}
          </span>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {t.hero.title}
          </h1>

          <p className="text-white/85 text-lg font-light leading-relaxed mb-10 max-w-lg">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#about"
              className="inline-flex items-center gap-2 bg-gold text-brand-dark font-semibold text-sm px-7 py-3.5 rounded hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 shadow-lg"
            >
              {t.hero.ctaPrimary}
              <FaArrowRight className="text-xs" />
            </a>
            <a
              href="#products"
              className="inline-flex items-center gap-2 border-2 border-white/60 text-white font-semibold text-sm px-7 py-3.5 rounded hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#stats"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors duration-200 animate-bounce"
        aria-label="Scroll down"
      >
        <FaChevronDown className="text-xl" />
      </a>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full block">
          <path d="M0,30 C480,60 960,0 1440,30 L1440,60 L0,60 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
