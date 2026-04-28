import { useEffect, useState } from 'react';
import { FaBars, FaTimes, FaLeaf } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const NAV_LINKS = [
  { key: 'business',       href: '#about' },
  { key: 'globalPresence', href: '#global' },
  { key: 'products',       href: '#products' },
  { key: 'sustainability', href: '#sustainability' },
  { key: 'publications',   href: '#businesses' },
  { key: 'media',          href: '#businesses' },
  { key: 'contact',        href: '#contact' },
];

function NavLink({ href, children, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="relative text-sm font-medium text-neutral-700 hover:text-brand-mid transition-colors duration-200 after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-0.5 after:bg-brand-mid after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
    >
      {children}
    </a>
  );
}

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'shadow-md' : 'border-b border-neutral-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-brand-dark flex items-center justify-center">
              <FaLeaf className="text-gold text-lg" />
            </div>
            <div className="leading-tight">
              <span className="block font-serif font-bold text-brand-dark text-[1rem]">
                Gumlamindo
              </span>
              <span className="block text-[0.6rem] font-semibold tracking-[0.15em] uppercase text-gold">
                Nourishing the world
              </span>
            </div>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-7 list-none flex-1 justify-center">
            {NAV_LINKS.map(({ key, href }) => (
              <li key={key}>
                <NavLink href={href}>{t.nav[key]}</NavLink>
              </li>
            ))}
          </ul>

          {/* Language toggle + hamburger */}
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {['id', 'en'].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold uppercase tracking-wide transition-colors duration-200 ${
                    lang === l
                      ? 'bg-brand-dark text-white'
                      : 'text-neutral-500 hover:bg-neutral-100'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <button
              className="lg:hidden p-1.5 text-neutral-700"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <FaBars className="text-xl" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-brand-dark flex flex-col items-center justify-center gap-8 transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          className="absolute top-5 right-6 text-white text-2xl"
          onClick={closeMenu}
          aria-label="Close menu"
        >
          <FaTimes />
        </button>

        {NAV_LINKS.map(({ key, href }) => (
          <a
            key={key}
            href={href}
            onClick={closeMenu}
            className="text-white text-xl font-medium hover:text-gold-light transition-colors duration-200"
          >
            {t.nav[key]}
          </a>
        ))}

        <div className="flex gap-3 mt-4">
          {['id', 'en'].map((l) => (
            <button
              key={l}
              onClick={() => { setLang(l); closeMenu(); }}
              className={`px-4 py-2 rounded text-sm font-semibold uppercase tracking-wide border transition-colors duration-200 ${
                lang === l
                  ? 'bg-gold text-brand-dark border-gold'
                  : 'text-white border-white/30 hover:border-white'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
