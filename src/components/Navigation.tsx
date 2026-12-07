import Image from './Image';
import { useState, useEffect, useRef } from 'react';
import { localizedPath, switchPath, tabPath, type View } from '../seo/routes';
import { useLanguage } from '../context/LanguageContext';

export type NavTab = View;

interface NavProps {
  currentTab: NavTab;
  onBookingOpen: () => void;
  initialPath: string;
}

export default function Navigation({ currentTab, onBookingOpen, initialPath }: NavProps) {
  const { language, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [darkSection, setDarkSection] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Check if current scroll is in dark-themed section
      const nightElements = [
        document.getElementById('dem-sao'),
        document.getElementById('cafe'),
        document.getElementById('contact'),
      ];

      const navProbe = 88;
      let isOverDark = false;
      for (const el of nightElements) {
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= navProbe && rect.bottom >= 28) {
            isOverDark = true;
            break;
          }
        }
      }
      setDarkSection(isOverDark);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentTab]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [menuOpen]);

  // Header uses dark styling when over dark sections (like Night room, Cafe, Contact)
  // When at top of home tab, it is transparent with dark text on sky/facade background (as shown in reference dashboard)
  const isHeaderDark = darkSection;
  const isAtHomeTop = currentTab === 'home' && !scrolled;
  const logoSrc = isHeaderDark ? '/logohemnha/logohem-9.png' : '/logohemnha/logohem-13.png';
  const textColor = isHeaderDark ? 'text-[#faf6ee]' : 'text-nagi-cardEdge';
  const inactiveDesktopNav = isHeaderDark
    ? 'text-[#faf6ee] hover:text-white hover:bg-white/10 font-medium'
    : 'text-nagi-cardEdge hover:text-black hover:bg-black/5 font-medium';
  const activeDesktopNav = isHeaderDark
    ? 'bg-white/15 text-white font-medium shadow-xs backdrop-blur-xs ring-1 ring-white/20'
    : 'bg-black/40 text-white font-medium shadow-xs backdrop-blur-xs';

  return (
    <nav
      ref={menuContainerRef}
      className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-300 ${
        scrolled
          ? darkSection
            ? 'bg-[#1e2a2e]/[0.98] border-b border-nagi-goldLight/20 shadow-md backdrop-blur-md'
            : 'bg-[#faf6f0]/[0.98] border-b border-nagi-border/15 shadow-sm backdrop-blur-md'
          : isAtHomeTop
            ? 'bg-gradient-to-b from-white/70 via-white/30 to-transparent backdrop-blur-[2px] border-b border-white/20'
            : darkSection
              ? 'bg-[#1e2a2e]/[0.97] backdrop-blur-md border-b border-nagi-goldLight/20'
              : 'bg-[#faf6f0]/85 backdrop-blur-md border-b border-[#223035]/10 shadow-xs'
      }`}
      aria-label="Site navigation"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 flex items-center justify-between gap-4 h-16 md:h-20">
        {/* Logo */}
        <a href={localizedPath(tabPath('home'), language)} onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none shrink-0"
          aria-label="Hẻm Nhà Living — Trang chủ"
        >
          <Image
            src={logoSrc}
            loading="eager"
            sizes="52px"
            alt="Hẻm Nhà Living logo"
            className="h-11 w-11 md:h-13 md:w-13 object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-xs shrink-0"
          />
          <div className={`transition-colors duration-300 ${textColor}`}>
            <span className="font-sans font-medium text-xl md:text-2xl block leading-tight tracking-tight whitespace-nowrap">
              Hẻm Nhà
            </span>
            <span
              className={`font-sans text-[0.62rem] md:text-[0.68rem] tracking-[0.25em] uppercase block font-semibold whitespace-nowrap ${
                isHeaderDark ? 'text-nagi-goldLight' : 'text-nagi-terracotta'
              }`}
            >
              Living
            </span>
          </div>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden xl:flex items-center gap-1 2xl:gap-2 shrink-0" role="list">
          {/* Home */}
          <li>
            <a href={localizedPath(tabPath('home'), language)} onClick={() => setMenuOpen(false)}
              className={`px-3 py-1.5 rounded-full font-sans text-sm tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap ${
                currentTab === 'home' ? activeDesktopNav : inactiveDesktopNav
              }`}
            >
              {t.nav.home}
            </a>
          </li>

          {/* Hẻm Nhà Moments Tab */}
          <li>
            <a href={localizedPath(tabPath('moments'), language)} onClick={() => setMenuOpen(false)}
              className={`px-3 py-1.5 rounded-full font-sans text-sm tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap ${
                currentTab === 'moments' ? activeDesktopNav : inactiveDesktopNav
              }`}
            >
              {t.nav.moments}
            </a>
          </li>

          {/* Hẻm Nhà DIY & Living Tab */}
          <li>
            <a href={localizedPath(tabPath('diy-living'), language)} onClick={() => setMenuOpen(false)}
              className={`px-3 py-1.5 rounded-full font-sans text-sm tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap ${
                currentTab === 'diy-living' ? activeDesktopNav : inactiveDesktopNav
              }`}
            >
              {t.nav.diyLiving}
            </a>
          </li>

          {/* Cafe */}
          <li>
            <a href={localizedPath(tabPath('home', 'cafe'), language)} onClick={() => setMenuOpen(false)}
              className={`px-3 py-1.5 rounded-full font-sans text-xs lg:text-sm tracking-wide transition-all duration-200 cursor-pointer ${inactiveDesktopNav}`}
            >
              {t.nav.cafe}
            </a>
          </li>

          {/* Amenities */}
          <li>
            <a href={localizedPath(tabPath('home', 'amenities'), language)} onClick={() => setMenuOpen(false)}
              className={`px-3 py-1.5 rounded-full font-sans text-xs lg:text-sm tracking-wide transition-all duration-200 cursor-pointer ${inactiveDesktopNav}`}
            >
              {t.nav.amenities}
            </a>
          </li>

          {/* Contact */}
          <li>
            <a href={localizedPath(tabPath('home', 'contact'), language)} onClick={() => setMenuOpen(false)}
              className={`px-3 py-1.5 rounded-full font-sans text-xs lg:text-sm tracking-wide transition-all duration-200 cursor-pointer ${inactiveDesktopNav}`}
            >
              {t.nav.contact}
            </a>
          </li>
        </ul>

        {/* Right controls: Language Switcher + CTA Button */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          {/* Language Switcher */}
          <div
            className="inline-flex items-center p-0.5 rounded-full border border-black/15 bg-white/40 backdrop-blur-xs text-xs font-sans transition-all duration-200 text-nagi-cardEdge"
            role="group"
            aria-label={t.nav.switchLangAria}
          >
            <a href={switchPath(initialPath, 'vi')}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                language === 'vi'
                  ? 'bg-white text-nagi-cardEdge shadow-xs'
                  : 'opacity-70 hover:opacity-100'
              }`}
              aria-current={language === 'vi'}
              title="Tiếng Việt"
            >
              VI
            </a>
            <a href={switchPath(initialPath, 'en')}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                language === 'en'
                  ? 'bg-white text-nagi-cardEdge shadow-xs'
                  : 'opacity-70 hover:opacity-100'
              }`}
              aria-current={language === 'en'}
              title="English"
            >
              EN
            </a>
          </div>

          {/* CTA Button matching reference image: warm sand/gold rounded button */}
          <button
            onClick={onBookingOpen}
            className="text-sm px-5 py-2.5 rounded-full bg-[#d9c7b0] hover:bg-[#cbb599] text-[#223035] font-semibold transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap shrink-0"
            aria-label={t.nav.checkAvailability}
          >
            {t.nav.checkAvailability}
          </button>
        </div>

        {/* Mobile controls (Language + Hamburger) */}
        <div className="flex xl:hidden items-center gap-2 shrink-0">
          {/* Mobile Language Switcher */}
          <div
            className="inline-flex items-center p-0.5 rounded-full border border-black/15 bg-white/40 backdrop-blur-xs text-[11px] font-sans transition-all duration-200 text-nagi-cardEdge"
            role="group"
            aria-label={t.nav.switchLangAria}
          >
            <a href={switchPath(initialPath, 'vi')}
              className={`px-2 py-0.5 rounded-full font-semibold transition-all duration-200 cursor-pointer ${
                language === 'vi'
                  ? 'bg-white text-nagi-cardEdge shadow-xs'
                  : 'opacity-70'
              }`}
            >
              VI
            </a>
            <a href={switchPath(initialPath, 'en')}
              className={`px-2 py-0.5 rounded-full font-semibold transition-all duration-200 cursor-pointer ${
                language === 'en'
                  ? 'bg-white text-nagi-cardEdge shadow-xs'
                  : 'opacity-70'
              }`}
            >
              EN
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className={`p-2.5 rounded-full transition-all duration-200 cursor-pointer ${
              isHeaderDark
                ? 'text-[#faf6ee] bg-white/10 hover:bg-white/15 active:bg-white/20'
                : 'text-nagi-cardEdge bg-black/5 hover:bg-black/10 active:bg-black/15'
            }`}
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(prev => !prev);
            }}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
          >
            <div className="flex flex-col gap-1.5 w-5 h-4 justify-center items-center">
              <span
                className={`block h-0.5 w-5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
              />
              <span
                className={`block h-0.5 w-5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`block h-0.5 w-5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      <div
        className={`xl:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          menuOpen ? 'max-h-[85vh] opacity-100 shadow-2xl' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`px-6 pb-6 pt-3 space-y-3 border-t overflow-y-auto max-h-[80vh] ${
            isHeaderDark
              ? 'bg-nagi-darkBg/98 border-nagi-goldLight/20 shadow-2xl backdrop-blur-md'
              : 'bg-nagi-sand/98 border-nagi-border/20 shadow-lg backdrop-blur-md'
          }`}
        >
          <a href={localizedPath(tabPath('home'), language)} onClick={() => setMenuOpen(false)}
            className={`w-full text-left font-sans text-base py-2.5 border-b border-current/10 flex items-center justify-between cursor-pointer ${
              currentTab === 'home'
                ? isHeaderDark ? 'font-semibold text-nagi-goldLight' : 'font-semibold text-nagi-terracotta'
                : textColor
            }`}
          >
            <span>{t.nav.home}</span>
          </a>

          <a href={localizedPath(tabPath('moments'), language)} onClick={() => setMenuOpen(false)}
            className={`w-full text-left font-sans text-base py-2.5 border-b border-current/10 flex items-center justify-between cursor-pointer ${
              currentTab === 'moments'
                ? isHeaderDark ? 'font-semibold text-nagi-goldLight' : 'font-semibold text-nagi-terracotta'
                : textColor
            }`}
          >
            <span>{t.nav.moments}</span>
          </a>

          <a href={localizedPath(tabPath('diy-living'), language)} onClick={() => setMenuOpen(false)}
            className={`w-full text-left font-sans text-base py-2.5 border-b border-current/10 flex items-center justify-between cursor-pointer ${
              currentTab === 'diy-living'
                ? isHeaderDark ? 'font-semibold text-nagi-goldLight' : 'font-semibold text-nagi-terracotta'
                : textColor
            }`}
          >
            <span>{t.nav.diyLiving}</span>
          </a>

          <a href={localizedPath(tabPath('home', 'cafe'), language)} onClick={() => setMenuOpen(false)}
            className={`w-full text-left font-sans text-base py-2.5 border-b border-current/10 cursor-pointer ${textColor}`}
          >
            {t.nav.cafe}
          </a>

          <a href={localizedPath(tabPath('home', 'amenities'), language)} onClick={() => setMenuOpen(false)}
            className={`w-full text-left font-sans text-base py-2.5 border-b border-current/10 cursor-pointer ${textColor}`}
          >
            {t.nav.amenities}
          </a>

          <a href={localizedPath(tabPath('home', 'contact'), language)} onClick={() => setMenuOpen(false)}
            className={`w-full text-left font-sans text-base py-2.5 border-b border-current/10 cursor-pointer ${textColor}`}
          >
            {t.nav.contact}
          </a>

          <a href={localizedPath(tabPath('policies'), language)} onClick={() => setMenuOpen(false)}
            className={`w-full text-left font-sans text-base py-2.5 border-b border-current/10 flex items-center justify-between cursor-pointer ${
              currentTab === 'policies'
                ? isHeaderDark ? 'font-semibold text-nagi-goldLight' : 'font-semibold text-nagi-terracotta'
                : textColor
            }`}
          >
            <span>{language === 'vi' ? 'Chính sách & Điều khoản' : 'Policies & Terms'}</span>
            <span className="text-xs opacity-60">⚖️</span>
          </a>

          <button
            onClick={() => {
              onBookingOpen();
              setMenuOpen(false);
            }}
            className={`btn-primary w-full mt-3 py-3 cursor-pointer ${
              isHeaderDark ? '!bg-nagi-goldLight !text-nagi-darkBg font-medium hover:!bg-white' : ''
            }`}
          >
            {t.nav.checkAvailability}
          </button>

          {/* Social & Map quick links */}
          <div className="pt-3 border-t border-current/10 flex items-center justify-center gap-4 text-xs font-sans">
            <a
              href="https://www.facebook.com/profile.php?id=61594197129289"
              target="_blank"
              rel="noopener noreferrer"
              className="text-nagi-muted hover:text-nagi-goldLight transition-colors"
            >
              Facebook
            </a>
            <span className="text-nagi-muted/40">•</span>
            <a
              href="https://www.instagram.com/hemnhaliving/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-nagi-muted hover:text-nagi-goldLight transition-colors"
            >
              Instagram
            </a>
            <span className="text-nagi-muted/40">•</span>
            <a
              href="https://www.tiktok.com/@hemnhaliving"
              target="_blank"
              rel="noopener noreferrer"
              className="text-nagi-muted hover:text-nagi-goldLight transition-colors"
            >
              TikTok
            </a>
            <span className="text-nagi-muted/40">•</span>
            <a
              href="https://maps.app.goo.gl/AoTNEA5Tfnqa4qhK8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-nagi-muted hover:text-nagi-goldLight transition-colors"
            >
              Google Maps
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
