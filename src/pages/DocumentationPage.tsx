import React from 'react';
import { FileText, Download, Search, BookOpen, Video, Settings, ExternalLink } from 'lucide-react';

export function DocumentationPage() {
  const docCategories = [
    {
      icon: BookOpen,
      title: 'Manuels Utilisateur',
      description: 'Guides complets pour l\'utilisation de vos équipements',
      docs: [
        {
          name: 'Guide d\'Installation CIJ Uniwell',
          type: 'PDF',
          size: '2.5 MB',
          pages: '45 pages',
          downloadUrl: '/documentation/guide-installation-cij.pdf'
        },
        {
          name: 'Manuel Laser Rottweil MLC/MLF',
          type: 'PDF',
          size: '3.2 MB',
          pages: '68 pages',
          downloadUrl: '/documentation/manuel-laser-rottweil.pdf'
        },
        {
          name: 'Guide TTO Compact',
          type: 'PDF',
          size: '1.8 MB',
          pages: '32 pages',
          downloadUrl: '/documentation/guide-tto-compact.pdf'
        }
      ]
    },
    {
      icon: Settings,
      title: 'Guides Techniques',
      description: 'Documentation technique avancée pour les professionnels',
      docs: [
        {
          name: 'Configuration Réseau et Intégration',
          type: 'PDF',
          size: '1.2 MB',
          pages: '28 pages',
          downloadUrl: '/documentation/config-reseau-integration.pdf'
        },
        {
          name: 'Guide Dépannage Avancé',
          type: 'PDF',
          size: '2.1 MB',
          pages: '52 pages',
          downloadUrl: '/documentation/guide-depannage-avance.pdf'
        },
        {
          name: 'Calibration et Réglages Fins',
          type: 'PDF',
          size: '1.9 MB',
          pages: '38 pages',
          downloadUrl: '/documentation/calibration-reglages-fins.pdf'
        }
      ]
    },
    {
      icon: FileText,
      title: 'Fiches Techniques',
      description: 'Spécifications détaillées et schémas techniques',
      docs: [
        {
          name: 'Comparatif Technologies d\'Impression',
          type: 'PDF',
          size: '800 KB',
          pages: '12 pages',
          downloadUrl: '/documentation/comparatif-technologies.pdf'
        },
        {
          name: 'Guide Choix Encres et Consommables',
          type: 'PDF',
          size: '1.1 MB',
          pages: '24 pages',
          downloadUrl: '/documentation/guide-choix-encres.pdf'
        },
        {
          name: 'Schémas Électriques et Connexions',
          type: 'PDF',
          size: '2.8 MB',
          pages: '35 pages',
          downloadUrl: '/documentation/schemas-electriques.pdf'
        }
      ]
    },
    {
      icon: Video,
      title: 'Formations Vidéo',
      description: 'Tutoriels vidéo interactifs pour la formation',
      docs: [
        {
          name: 'Formation Débutant - Prise en Main',
          type: 'MP4',
          size: '45 MB',
          pages: '15 min',
          downloadUrl: '#',
          external: true
        },
        {
          name: 'Maintenance Préventive - Tutoriel',
          type: 'MP4',
          size: '67 MB',
          pages: '22 min',
          downloadUrl: '#',
          external: true
        },
        {
          name: 'Dépannage - Cas Pratiques',
          type: 'MP4',
          size: '89 MB',
          pages: '28 min',
          downloadUrl: '#',
          external: true
        }
      ]
    }
  ];

  const supportResources = [
    {
      title: 'Centre de Support en Ligne',
      description: 'Base de connaissances interactive avec FAQ et tutoriels',
      icon: '🔍',
      link: '#'
    },
    {
      title: 'Communauté Utilisateurs',
      description: 'Forum d\'échanges entre utilisateurs et experts',
      icon: '👥',
      link: '#'
    },
    {
      title: 'Mise à Jour Firmware',
      description: 'Dernières versions de firmware et logiciels',
      icon: '⚡',
      link: '#'
    },
    {
      title: 'Bibliothèque 3D',
      description: 'Modèles 3D et schémas techniques',
      icon: '📐',
      link: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-brand-cyan-50">
      {/* Hero Section */}
      <div className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-5xl font-bold mb-6">Documentation</h1>
          <p className="text-xl text-neutral-300 max-w-3xl">
            Accédez à notre bibliothèque complète de documentation technique, 
            guides utilisateur et ressources de formation.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher dans la documentation..."
              className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-cyan-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Documentation Categories */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Catégories de Documentation</h2>
        <div className="space-y-12">
          {docCategories.map((category, categoryIndex) => {
            const IconComponent = category.icon;
            return (
              <div key={categoryIndex} className="bg-white rounded-xl p-8 shadow-lg">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-brand-cyan-100 w-12 h-12 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-brand-cyan-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-neutral-900">{category.title}</h3>
                    <p className="text-neutral-600">{category.description}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.docs.map((doc, docIndex) => (
                    <div key={docIndex} className="border border-neutral-200 rounded-lg p-4 hover:border-brand-cyan-300 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-semibold text-neutral-900 text-sm mb-1">{doc.name}</h4>
                          <div className="flex items-center gap-3 text-xs text-neutral-500">
                            <span>{doc.type}</span>
                            <span>{doc.size}</span>
                            <span>{doc.pages}</span>
                          </div>
                        </div>
                        <FileText className="w-5 h-5 text-neutral-400" />
                      </div>
                      
                      {doc.external ? (
                        <a
                          href={doc.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-brand-cyan-600 hover:text-brand-cyan-700"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Regarder
                        </a>
                      ) : (
                        <a
                          href={doc.downloadUrl}
                          download
                          className="inline-flex items-center gap-1 text-xs text-brand-cyan-600 hover:text-brand-cyan-700"
                        >
                          <Download className="w-3 h-3" />
                          Télécharger
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Support Resources */}
      <div className="bg-neutral-100 py-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Ressources de Support</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportResources.map((resource, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="text-3xl mb-4">{resource.icon}</div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{resource.title}</h3>
                <p className="text-neutral-600 text-sm mb-4">{resource.description}</p>
                <a 
                  href={resource.link}
                  className="btn btn-primary btn-sm inline-flex items-center gap-1"
                >
                  Accéder
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Need Help CTA */}
      <div className="bg-brand-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Vous ne Trouvez pas ce que Vous Cherchez ?</h2>
          <p className="text-xl text-brand-cyan-100 mb-8">
            Notre équipe de support technique est disponible pour vous aider à trouver 
            la documentation dont vous avez besoin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:support@powerprint.tn"
              className="btn bg-white text-brand-cyan-600 hover:bg-neutral-100"
            >
              support@powerprint.tn
            </a>
            <a 
              href="tel:+21694275084"
              className="btn bg-brand-cyan-700 text-white hover:bg-brand-cyan-800"
            >
              +216 94 275 084
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}