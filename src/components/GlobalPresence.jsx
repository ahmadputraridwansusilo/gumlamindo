import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { FadeIn } from './FadeIn';
import { SectionTag, SectionTitle, Divider } from './ui';
import { useLanguage } from '../context/LanguageContext';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

export default function GlobalPresence() {
  const { t } = useLanguage();

  return (
    <section id="global" className="bg-brand-dark text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center max-w-2xl mx-auto mb-12">
          <SectionTag className="text-gold-light">{t.global.tag}</SectionTag>
          <SectionTitle className="text-white">{t.global.title}</SectionTitle>
          <Divider className="bg-gold-light mx-auto" />
          <p className="text-white/70 text-sm leading-relaxed">{t.global.desc}</p>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 max-w-4xl mx-auto mb-10">
            <ComposableMap
              projectionConfig={{ scale: 147 }}
              style={{ width: '100%', height: 'auto' }}
            >
              <Geographies geography={GEO_URL}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      style={{
                        default: { fill: '#4caf75', stroke: '#1a4a2e', strokeWidth: 0.5, outline: 'none' },
                        hover:   { fill: '#c8a84b', stroke: '#1a4a2e', strokeWidth: 0.5, outline: 'none' },
                        pressed: { fill: '#c8a84b', outline: 'none' },
                      }}
                    />
                  ))
                }
              </Geographies>
            </ComposableMap>
          </div>
        </FadeIn>

        <FadeIn delay={200} className="flex flex-wrap gap-2.5 justify-center">
          {t.global.countries.map((country) => (
            <span
              key={country}
              className="bg-white/10 border border-white/20 text-white/90 text-xs px-4 py-1.5 rounded-full tracking-wide"
            >
              {country}
            </span>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
