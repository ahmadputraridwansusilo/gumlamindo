import { FaLeaf, FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const SOCIAL_LINKS = [
  { Icon: FaFacebookF,  label: 'Facebook' },
  { Icon: FaTwitter,    label: 'Twitter' },
  { Icon: FaInstagram,  label: 'Instagram' },
  { Icon: FaYoutube,    label: 'YouTube' },
  { Icon: FaLinkedinIn, label: 'LinkedIn' },
];

const FOOTER_COLS = ['company', 'products', 'contact'];

export default function Footer() {
  const { t } = useLanguage();
  const tf = t.footer;

  return (
    <footer className="bg-brand-footer text-white/70">
      {/* Wave transition */}
      <div className="bg-gradient-to-br from-brand-mid to-brand-dark leading-none">
        <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="w-full block">
          <path d="M0,25 C480,50 960,0 1440,25 L1440,50 L0,50 Z" fill="#0f2d1c" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 pb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <a href="#" className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-brand-dark border border-white/10 flex items-center justify-center">
              <FaLeaf className="text-gold text-lg" />
            </div>
            <div className="leading-tight">
              <span className="block font-serif font-bold text-white text-sm">Gumlamindo</span>
              <span className="block text-[0.6rem] font-semibold tracking-[0.15em] uppercase text-gold">
                {tf.tagline}
              </span>
            </div>
          </a>
          <p className="text-sm leading-relaxed opacity-70 mb-6">{tf.brand}</p>
          <div className="flex gap-2.5">
            {SOCIAL_LINKS.map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-brand-dark transition-colors duration-200"
              >
                <Icon className="text-sm" />
              </a>
            ))}
          </div>
        </div>

        {/* Nav columns */}
        {FOOTER_COLS.map((col) => (
          <div key={col}>
            <h5 className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-5">
              {tf[col].title}
            </h5>
            <ul className="space-y-3">
              {tf[col].links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white/60 hover:text-gold-light transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
        <span>{tf.copyright}</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white/70 transition-colors duration-200">{tf.privacy}</a>
          <a href="#" className="hover:text-white/70 transition-colors duration-200">{tf.terms}</a>
        </div>
      </div>
    </footer>
  );
}
