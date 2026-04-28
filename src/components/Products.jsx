import { FadeIn } from './FadeIn';
import { SectionTag, SectionTitle, Divider } from './ui';
import { useLanguage } from '../context/LanguageContext';

export default function Products() {
  const { t } = useLanguage();

  return (
    <section id="products" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center max-w-xl mx-auto mb-14">
          <SectionTag className="text-brand-mid">{t.products.tag}</SectionTag>
          <SectionTitle className="text-brand-dark">{t.products.title}</SectionTitle>
          <Divider className="mx-auto" />
          <p className="text-neutral-500 text-sm leading-relaxed">{t.products.desc}</p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.products.items.map((product, i) => (
            <FadeIn key={product.title} delay={i * 100}>
              <div className="rounded-xl overflow-hidden shadow-md hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer group">
                <div className="overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 bg-white">
                  <h4 className="font-serif text-brand-dark font-bold text-base mb-1.5">{product.title}</h4>
                  <p className="text-neutral-500 text-xs leading-relaxed">{product.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
