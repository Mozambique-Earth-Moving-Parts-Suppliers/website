import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Menu, 
  X, 
  Globe, 
  ChevronDown, 
  Phone, 
  FileText 
} from 'lucide-react';

const languages = [
  { code: 'en', name: 'nav.translation.languages.en', icon: '🇺🇸' },
  { code: 'pt', name: 'nav.translation.languages.pt', icon: '🇵🇹' },
  { code: 'fr', name: 'nav.translation.languages.fr', icon: '🇫🇷' },
];

const Header = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const location = useLocation();

  // Responsive check
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', label: 'nav.home' },
    { path: '/about', label: 'nav.about' },
    { path: '/brands', label: 'nav.brands' },
    { path: '/products', label: 'nav.products' },
    { path: '/services', label: 'nav.services' },
    { path: '/contact', label: 'nav.contact' },
  ];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setIsLanguageOpen(false);
    setIsMenuOpen(false);
  };

  const LanguageSelector = () => (
    <div className="relative">
      <button 
        onClick={() => setIsLanguageOpen(!isLanguageOpen)}
        className="flex items-center space-x-2 text-white hover:text-primary transition-colors"
        aria-label={t('nav.translation.icon')}
        title={t('nav.translation.description')}
      >
        <Globe className="w-6 h-6" />
        {!isMobile && <span>{t('nav.translation.icon')}</span>}
        <ChevronDown className="w-4 h-4" />
      </button>
      
      {isLanguageOpen && (
        <div className={`
          ${isMobile 
            ? 'w-full space-y-2 border-t border-gray-200 pt-4' 
            : 'absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg'
          }
        `}>
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`
                flex items-center w-full text-left px-4 py-3 text-sm 
                text-gray-700 hover:text-blue-600 hover:bg-blue-50 
                transition-colors
                ${isMobile ? '' : 'first:rounded-t-xl last:rounded-b-xl'}
              `}
            >
              <span className="mr-2 text-lg">{lang.icon}</span>
              {t(lang.name)}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <header className="bg-accent text-white fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src="/images/brand-logos/meps-logo.png" alt="MEPS Logo" className="h-12" />
          </Link>

          {/* Desktop Navigation */}
          {!isMobile ? (
            <>
              <nav className="flex space-x-8">
                {navItems.map(({ path, label }) => (
                  <Link
                    key={path}
                    to={path}
                    className={`text-sm font-medium transition-colors hover:text-primary ${
                      isActive(path) ? 'text-primary' : 'text-white'
                    }`}
                  >
                    {t(label)}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center space-x-4">
                <LanguageSelector />
                <a
                  href="tel:+258000000000"
                  className="text-sm font-medium hover:text-primary transition-colors flex items-center"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  +258 00 000 0000
                </a>
                <Link 
                  to="/quote"
                  className="bg-primary text-accent px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-hover transition-colors flex items-center"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  {t('nav.quote')}
                </Link>
              </div>
            </>
          ) : (
            <div className="flex items-center space-x-4">
              <LanguageSelector />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-primary"
                aria-label="Toggle Menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          )}
        </div>

        {/* Mobile Navigation Menu */}
        {isMobile && isMenuOpen && (
          <div className="md:hidden bg-accent">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`
                    block py-3 px-4
                    ${isActive(path)
                      ? 'text-primary bg-primary/10 font-semibold'
                      : 'text-white hover:bg-white/10'
                    } rounded-lg transition-colors
                  `}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(label)}
                </Link>
              ))}

              <div className="border-t border-white/20 pt-4 space-y-3">
                <a
                  href="tel:+258000000000"
                  className="flex items-center text-white hover:text-primary transition-colors py-2"
                >
                  <Phone className="w-5 h-5 mr-3" />
                  +258 00 000 0000
                </a>
                <Link 
                  to="/quote"
                  className="w-full bg-primary text-accent px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-hover transition-colors flex items-center justify-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <FileText className="w-5 h-5 mr-2" />
                  {t('nav.quote')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
