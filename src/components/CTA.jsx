import { FaWhatsapp } from 'react-icons/fa';
import { FadeIn } from './FadeIn';
import { useLanguage } from '../context/LanguageContext';

// Nomor WhatsApp — ubah di sini jika nomor berubah
const WA_NUMBER = '6282377111019'; // format internasional tanpa +

export default function CTA() {
  const { t } = useLanguage();

  const waUrl = `https://wa.me/${WA_NUMBER}`;

  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-br from-brand-mid to-brand-dark text-white text-center">
      <FadeIn className="max-w-xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">{t.cta.title}</h2>
        <p className="text-white/80 text-base leading-relaxed mb-10">{t.cta.desc}</p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 bg-[#25D366] text-white font-semibold text-sm px-8 py-4 rounded hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 shadow-lg"
        >
          <FaWhatsapp className="text-xl" />
          {t.cta.cta}
        </a>
      </FadeIn>
    </section>
  );
}
