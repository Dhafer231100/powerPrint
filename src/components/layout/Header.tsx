import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Accueil', href: '/fr/' },
    { name: 'Produits', href: '/fr/produits' },
    { name: 'À Propos', href: '/fr/a-propos' },
    { name: 'Blog', href: '/fr/blog' },
    { name: 'Contact', href: '/fr/contact' },
  ];

  const isActiveRoute = (href: string) => {
    return location.pathname === href;
  };

  return (
    <motion.header 
      className={`nav-primary ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="nav-container">
        {/* Logo */}
        <motion.a 
          href="/fr/" 
          className="flex items-center group" 
          onClick={(e) => {
            e.preventDefault();
            navigate('/fr/');
            window.scrollTo(0, 0);
          }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <motion.img 
            src="/logo.png" 
            alt="PowerPrint - Impression & Marquage Industriel" 
            className="h-12 w-auto transition-all duration-300 group-hover:drop-shadow-sm"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
        </motion.a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-2 flex-1" role="navigation" aria-label="Navigation principale">
          {navigation.map((item) => (
            <motion.div 
              key={item.name}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.href);
                }}
                className={`nav-item ${
                  isActiveRoute(item.href) ? 'active' : ''
                }`}
              >
                {item.name}
              </a>
            </motion.div>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <motion.a 
            href="tel:+21694275084" 
            className="nav-cta-phone"
            aria-label="Appeler PowerPrint"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Phone className="w-4 h-4" />
            <span className="font-semibold">+216 94 275 084</span>
          </motion.a>
          
          <motion.a 
            href="https://wa.me/21694275084?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20vos%20solutions%20d%27impression%20industrielle."
            className="nav-cta-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact WhatsApp"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <MessageCircle className="w-4 h-4" />
            Devis Rapide
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          className="nav-mobile-button lg:hidden"
          aria-label="Ouvrir le menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            {isMobileMenuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-6 h-6 text-neutral-700" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="w-6 h-6 text-neutral-700" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="lg:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="nav-mobile-menu lg:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
        {/* Mobile Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-200/70">
          <motion.a 
            href="/fr/" 
            onClick={(e) => {
              e.preventDefault();
              navigate('/fr/');
              window.scrollTo(0, 0);
              setIsMobileMenuOpen(false);
            }}
            whileHover={{ scale: 1.02 }}
          >
            <img 
              src="/logo.png" 
              alt="PowerPrint" 
              className="h-8 w-auto"
            />
          </motion.a>
          <motion.button
            className="nav-mobile-button"
            aria-label="Fermer le menu"
            onClick={() => setIsMobileMenuOpen(false)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <X className="w-6 h-6 text-neutral-700" />
          </motion.button>
        </div>

        {/* Mobile Search */}
        <div className="p-6 border-b border-neutral-200/70">
          <div className="relative">
            <input
              type="search"
              placeholder="Rechercher des produits..."
              className="w-full h-12 px-4 pl-12 border-2 border-neutral-200 rounded-xl 
                         focus:border-[#0099C7] focus:ring-2 focus:ring-cyan-500/20 
                         focus:outline-none transition-all duration-300"
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
              <svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex-1 overflow-y-auto py-4" aria-label="Navigation mobile">
          {navigation.map((item, index) => (
            <motion.div 
              key={item.name} 
              className="border-b border-neutral-100"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              <a
                href={item.href}
                className={`nav-mobile-item ${
                  isActiveRoute(item.href) ? 'active' : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.href);
                  setIsMobileMenuOpen(false);
                }}
              >
                <span className="font-semibold">{item.name}</span>
                <svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          ))}
        </nav>

        {/* Mobile Actions */}
        <div className="p-6 border-t border-neutral-200/70 space-y-4">
          <motion.a 
            href="tel:+21694275084"
            className="flex items-center gap-3 p-4 bg-gradient-to-r from-neutral-50 to-blue-50 rounded-xl 
                       hover:from-brand-cyan-50 hover:to-blue-50 transition-all duration-300"
            whileHover={{ scale: 1.02 }}
          >
            <Phone className="w-5 h-5 text-brand-cyan-600" />
            <span className="font-semibold text-neutral-800">+216 71 234 567</span>
          </motion.a>
          
          <motion.a 
            href="https://wa.me/21694275084?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20vos%20solutions%20d%27impression%20industrielle."
            className="nav-cta-whatsapp w-full flex items-center justify-center gap-2"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <MessageCircle className="w-4 h-4" />
            Contact WhatsApp
          </motion.a>
        </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}