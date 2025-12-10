import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { name: 'À Propos', href: '/fr/a-propos' },
    { name: 'Nos Services', href: '/fr/services' },
    { name: 'Certifications', href: '/fr/certifications' },
    { name: 'Carrières', href: '/fr/carrieres' },
  ];

  const productLinks = [
    { name: 'CIJ Printers', href: '/fr/produits/cij' },
    { name: 'Laser Marking', href: '/fr/produits/laser' },
    { name: 'TTO', href: '/fr/produits/tto' },
    { name: 'DOD', href: '/fr/produits/dod' },
    { name: 'TIJ Systems', href: '/fr/produits/tij' },
    { name: 'Encres, solvants et pièces de rechange', href: '/fr/produits/consommables' },
  ];

  const supportLinks = [
    { name: 'Support Technique', href: '/fr/support' },
    { name: 'Maintenance', href: '/fr/maintenance' },
    { name: 'Documentation', href: '/fr/documentation' },
  ];

  const serviceAreas = [
    'Grand Tunis', 'Manouba', 'Sfax', 'Sousse', 'Nabeul', 
    'Médenine', 'Gabès', 'Kairouan', 'Gafsa', 'Bizerte'
  ];

  return (
    <footer className="bg-neutral-900 text-neutral-50">
      <div className="max-w-hero mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <img 
                src="/logo-footer.png" 
                alt="PowerPrint - Logo" 
                className="h-12 w-auto mb-4"
              />
              <h3 className="text-heading-lg font-semibold text-white mb-3">
                Votre Spécialiste en Impression & Marquage Industriel
              </h3>
              <p className="text-body-base text-neutral-300 mb-6">
                Plus de 15 ans d'expertise au service des industries tunisiennes avec des solutions d'impression industrielle certifiées.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-brand-cyan-400">15+</div>
                <div className="text-xs text-neutral-400">Années d'expérience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-brand-cyan-400">250+</div>
                <div className="text-xs text-neutral-400">projets réalisés</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-brand-cyan-400">24/7</div>
                <div className="text-xs text-neutral-400">Support technique</div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h4 className="text-heading-sm font-semibold text-white mb-6">Liens Rapides</h4>
            <div className="space-y-4">
              <div>
                <h5 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-3">
                  Entreprise
                </h5>
                <ul className="space-y-2">
                  {companyLinks.map((link) => (
                    <li key={link.name}>
                      <Link 
                        to={link.href}
                        className="text-neutral-300 hover:text-brand-cyan-400 transition-colors duration-base"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h5 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-3">
                  Produits
                </h5>
                <ul className="space-y-2">
                  {productLinks.map((link) => (
                    <li key={link.name}>
                      <Link 
                        to={link.href}
                        className="text-neutral-300 hover:text-brand-cyan-400 transition-colors duration-base"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Support & Service Areas */}
          <div className="lg:col-span-1">
            <h4 className="text-heading-sm font-semibold text-white mb-6">Support & Services</h4>
            <ul className="space-y-2 mb-8">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-neutral-300 hover:text-brand-cyan-400 transition-colors duration-base"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h5 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-3">
              Zones d'Intervention
            </h5>
            <div className="grid grid-cols-2 gap-2">
              {serviceAreas.map((area) => (
                <div 
                  key={area}
                  className="text-xs text-neutral-400 py-1"
                >
                  {area}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h4 className="text-heading-sm font-semibold text-white mb-6">Contact</h4>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-neutral-300 text-sm">Immeuble Ahmed Bey</div>
                  <div className="text-neutral-300 text-sm">Route de l'Aéroport</div>
                  <div className="text-neutral-300 text-sm">Manouba 2010, Tunisie</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-cyan-400 flex-shrink-0" />
                <a 
                  href="tel:+21694275084" 
                  className="text-neutral-300 hover:text-brand-cyan-400 transition-colors duration-base"
                >
                  +216 94 275 084
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-cyan-400 flex-shrink-0" />
                <a 
                  href="mailto:contact@powerprint.tn" 
                  className="text-neutral-300 hover:text-brand-cyan-400 transition-colors duration-base"
                >
                  contact@powerprint.tn
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-neutral-300 text-sm">Lun - Ven: 8h00 - 17h00</div>
                  <div className="text-brand-cyan-400 text-sm">Support 24/7 disponible</div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a 
              href="https://wa.me/21694275084?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20vos%20solutions%20d%27impression%20industrielle."
              className="btn btn-primary w-full flex items-center justify-center gap-2 mb-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-4 h-4" />
              Contact Direct WhatsApp
            </a>

            {/* Certifications */}
            <div className="bg-neutral-800 rounded-lg p-4">
              <h6 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
                Certifications
              </h6>
              <div className="space-y-2">
                <a 
                  href="/certifications/iso9001-2023.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="text-xs text-neutral-300 hover:text-brand-cyan-400 transition-colors duration-200 flex items-center gap-2">
                    <div className="w-2 h-2 bg-brand-cyan-400 rounded-full group-hover:scale-110 transition-transform duration-200"></div>
                    <span>ISO 9001:2023 - Système de Management de la Qualité</span>
                  </div>
                </a>
                <a 
                  href="/certifications/ems-certification.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="text-xs text-neutral-300 hover:text-brand-cyan-400 transition-colors duration-200 flex items-center gap-2">
                    <div className="w-2 h-2 bg-brand-cyan-400 rounded-full group-hover:scale-110 transition-transform duration-200"></div>
                    <span>EMS - Système de Management Environnemental</span>
                  </div>
                </a>
                <a 
                  href="/certifications/ce-marking-2021.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="text-xs text-neutral-300 hover:text-brand-cyan-400 transition-colors duration-200 flex items-center gap-2">
                    <div className="w-2 h-2 bg-brand-cyan-400 rounded-full group-hover:scale-110 transition-transform duration-200"></div>
                    <span>CE Marking - Conformité Européenne</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="flex flex-col lg:flex-row items-center gap-6">
              <div className="text-sm text-neutral-400">
                © {currentYear} PowerPrint - Impression & Marquage Industriel. Tous droits réservés.
              </div>
              
              {/* Logo at bottom */}
              <img 
                src="/images/bottom-logo.png" 
                alt="PowerPrint Logo" 
                className="h-8 w-auto"
              />
            </div>
            
            <div className="flex items-center gap-6">
              <Link 
                to="/fr/mentions-legales" 
                className="text-sm text-neutral-400 hover:text-brand-cyan-400 transition-colors duration-base"
              >
                Mentions Légales
              </Link>
              <Link 
                to="/fr/politique-confidentialite" 
                className="text-sm text-neutral-400 hover:text-brand-cyan-400 transition-colors duration-base"
              >
                Politique de Confidentialité
              </Link>
              <Link 
                to="/fr/cookies" 
                className="text-sm text-neutral-400 hover:text-brand-cyan-400 transition-colors duration-base"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}