import { FadeIn } from './FadeIn';
import { SectionTag, SectionTitle, Divider } from './ui';
import { useLanguage } from '../context/LanguageContext';

function TimelineDot({ year }) {
  return (
    <div className="flex justify-center flex-shrink-0">
      <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center font-serif text-xs font-bold text-brand-dark shadow-md z-10">
        {year}
      </div>
    </div>
  );
}

function TimelineContent({ item, align = 'left' }) {
  return (
    <div className={align === 'right' ? 'text-right' : ''}>
      <h3 className="font-serif text-gold-light text-lg md:text-xl font-bold mb-2">{item.title}</h3>
      <p className="text-white/75 text-sm leading-relaxed">{item.desc}</p>
    </div>
  );
}

export default function Timeline() {
  const { t } = useLanguage();

  return (
    <section id="businesses" className="bg-brand-dark text-white py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn className="text-center max-w-xl mx-auto mb-14">
          <SectionTag className="text-gold-light">{t.timeline.tag}</SectionTag>
          <SectionTitle className="text-white">{t.timeline.title}</SectionTitle>
          <Divider className="bg-gold-light mx-auto" />
          <p className="text-white/70 text-sm leading-relaxed">{t.timeline.desc}</p>
        </FadeIn>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/15 md:-translate-x-px" />

          {t.timeline.items.map((item, i) => (
            <FadeIn key={item.year} delay={i * 80}>
              {/* Desktop: alternating left/right */}
              <div className="hidden md:grid grid-cols-timeline gap-x-8 mb-12 items-start">
                {i % 2 === 0 ? (
                  <>
                    <TimelineContent item={item} align="right" />
                    <TimelineDot year={item.year} />
                    <div />
                  </>
                ) : (
                  <>
                    <div />
                    <TimelineDot year={item.year} />
                    <TimelineContent item={item} align="left" />
                  </>
                )}
              </div>

              {/* Mobile: left-aligned */}
              <div className="md:hidden flex gap-5 mb-10 items-start pl-1">
                <TimelineDot year={item.year} />
                <div className="flex-1 pt-1">
                  <h3 className="font-serif text-gold-light text-lg font-bold mb-1">{item.title}</h3>
                  <p className="text-white/75 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
