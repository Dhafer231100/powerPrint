import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Zap, Settings, Printer } from 'lucide-react';
import { motion } from 'framer-motion';

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('CIJ');

  const categories = [
    { 
      id: 'CIJ', 
      name: 'CIJ Printers', 
      icon: Printer,
      description: 'Imprimantes à jet d\'encre continu haute performance'
    },
    { 
      id: 'TIJ', 
      name: 'TIJ Systems', 
      icon: Zap,
      description: 'Technologie d\'impression thermique par jet d\'encre'
    },
    { 
      id: 'LASER', 
      name: 'Laser Marking', 
      icon: Settings,
      description: 'Marquage laser permanent et haute précision'
    },
    { 
      id: 'TTO', 
      name: 'TTO', 
      icon: CheckCircle,
      description: 'Transfert thermique pour applications spécialisées'
    },
    { 
      id: 'DOD', 
      name: 'DOD', 
      icon: Settings,
      description: 'Drop On Demand pour impression haute résolution'
    },
    { 
      id: 'CONSUMABLES', 
      name: 'Encres, solvants et pièces de rechange', 
      icon: CheckCircle,
      description: 'Gamme complète de consommables industriels'
    }
  ];

  const products = {
    'CIJ': [
      {
        id: 'uniwell-1940',
        name: 'Uniwell 1940 CIJ',
        subtitle: 'Performance Standard Robuste',
        maxSpeed: '280 m/min',
        lines: '1-5 lignes (32 dots)',
        nozzle: '32 dots matrix',
        description: 'Imprimante CIJ Uniwell 1940 avec système Android intuitif et technologie Double Auto Flush pour une qualité d\'impression constante.',
        features: [
          'Vitesse maximale: 280m/min (5x5 single line)',
          'Interface Android 10.1" tactile',
          'Système Double Auto Flush-Nozzle innovant',
          'Mémoire flash 8GB pour templates',
          'Support multi-langues complet (FR/EN/DE/ES/AR...)',
          'Certifications TUV/ISO9001 et CE',
          'Compatibilité élargie: chinois, arabe, persan'
        ],
        applications: ['Industrie alimentaire', 'Boissons', 'Produits chimiques', 'Traçabilité produits'],
        compatibility: ['Encres à base d\'eau', 'Encres solvant', 'Encres alimentaires', 'Full range inks'],
        price: 'Sur devis',
        image: '/images/cij-uniwell-1940.jpg',
        brochure: '/brochures/rottweil-uniwell-1940-cij.pdf'
      },
      {
        id: 'uniwell-1830',
        name: 'Uniwell 1830 CIJ',
        subtitle: 'Compact Small Character',
        maxSpeed: '250 m/min',
        lines: '1-5 lignes',
        nozzle: '55μ/70μ nozzles',
        description: 'Imprimante CIJ Uniwell 1830 compacte avec nozzles spéciales 55μ (encre noire) et 70μ (encre blanche) pour applications polyvalentes.',
        features: [
          'Vitesse: 250m/min (5x5 single line)',
          'Nozzles spécialisées: 55μ noir / 70μ blanc',
          'Android operating system intuitif',
          'Logiciel WYSIWYG avec éditeur graphique',
          'Système OPS + DMS intégré',
          'Multi-level passwords sécurité',
          'Facilité de maintenance exceptionnelle'
        ],
        applications: ['Alimentaire', 'Boissons', 'Produits chimiques', 'Câbles et fils'],
        compatibility: ['Encres noires et blanches', 'Supports variés', 'Industries réglementées'],
        price: 'Sur devis',
        image: '/images/cij-uniwell-1830.png',
        brochure: '/brochures/rottweil-uniwell-1830-cij.pdf'
      },
      {
        id: 'uniwell-1850',
        name: 'Uniwell 1850 CIJ',
        subtitle: 'High Speed Performance',
        maxSpeed: '410 m/min',
        lines: '1-8 lignes (48 dots)',
        nozzle: '55μ nozzles, 88k resonator',
        description: 'Imprimante CIJ Uniwell 1850 haute vitesse avec resonator 88k et résolution 48 dots pour applications industrielles exigeantes.',
        features: [
          'Vitesse record: 410m/min (5x5 single line)',
          '88k resonator pour performance optimale',
          'Résolution: 1-8 lignes (48 dots)',
          'Encres multi-couleurs: noir, blanc, bleu, rouge',
          'Industries spécialisées: Électrique, Automobile, Pharma',
          'Système stable German original design',
          'Maintenance réduite et coût-efficacité'
        ],
        applications: ['Industrie électrique', 'Pièces automobiles', 'Nouvelle énergie', 'Pharmaceutique'],
        compatibility: ['Encres multi-couleurs', 'Applications haute vitesse', 'Environnements industriels'],
        price: 'Sur devis',
        image: '/images/cij-uniwell-1850.png',
        brochure: '/brochures/rottweil-uniwell-1850-cij.pdf'
      },
      {
        id: 'uniwell-1860',
        name: 'Uniwell 1860 CIJ',
        subtitle: 'Ultra High Speed Micron',
        maxSpeed: '500 m/min',
        lines: '1-8 lignes (48 dots)',
        nozzle: '40μ nozzles, 125k resonator',
        description: 'Imprimante CIJ Uniwell 1860 ultra-haute vitesse avec nozzles micron 40μ et resonator 125k pour précision et performance maximales.',
        features: [
          'Vitesse ultime: 500m/min (5x5 single line)',
          'Nozzles micron 40μ ultra-précises',
          '125k resonator pour performance extrême',
          'Résolution 1-8 lignes (48 dots)',
          'Vitesse 125k: jusqu\'à 521m/min (5x5)',
          'Encres multi-couleurs haute performance',
          'Technologie german premium components'
        ],
        applications: ['Production ultra-rapide', 'Applications de précision', 'Industries haute technologie', 'Marquage critique'],
        compatibility: ['Encres ultra-précises', 'Environnements haute vitesse', 'Applications pharmaceutical'],
        price: 'Sur devis',
        image: '/images/cij-uniwell-1860.png',
        brochure: '/brochures/rottweil-uniwell-1860-cij.pdf'
      },
      {
        id: 'uniwell-1920',
        name: 'Uniwell 1920 CIJ',
        subtitle: 'Encre Double Performance',
        maxSpeed: '280 m/min',
        lines: '1-5 lignes',
        nozzle: '55μ nozzles double encre',
        description: 'Imprimante CIJ Uniwell 1920 avec système d\'encre double innovant permettant l\'utilisation simultanée de deux couleurs d\'encre.',
        features: [
          'Vitesse: 280m/min (5x5 single line)',
          'Système d\'encre double unique',
          'Nozzles 55μ haute précision',
          'Android 10.1" interface tactile',
          'Double Auto Flush-Nozzle system',
          'Support multi-couleurs simultané',
          'Applications industrielles polyvalentes'
        ],
        applications: ['Industrie alimentaire', 'Boissons', 'Marquage dual-color', 'Traçabilité avancée'],
        compatibility: ['Encres double-couleurs', 'Supports variés', 'Applications multi-couleurs'],
        price: 'Sur devis',
        image: '/images/cij-uniwell-1920.jpg',
        brochure: '/brochures/uniwell-1920-1930-cij.pdf'
      },
      {
        id: 'uniwell-1930',
        name: 'Uniwell 1930 CIJ',
        subtitle: 'Encre Double Advanced',
        maxSpeed: '300 m/min',
        lines: '1-8 lignes (48 dots)',
        nozzle: '55μ nozzles double encre avancée',
        description: 'Imprimante CIJ Uniwell 1930 avancée avec système d\'encre double et capacités multi-lignes pour applications industrielles complexes.',
        features: [
          'Vitesse: 300m/min (5x5 single line)',
          'Système d\'encre double avancé',
          'Résolution: 1-8 lignes (48 dots)',
          '88k resonator haute performance',
          'Android interface professionnelle',
          'Support multi-lignes et multi-couleurs',
          'Performance industrielle optimisée'
        ],
        applications: ['Industrie pharmaceutique', 'Cosmétiques', 'Marquage premium', 'Applications complexes'],
        compatibility: ['Encres double-couleurs avancées', 'Applications multi-lignes', 'Industries spécialisées'],
        price: 'Sur devis',
        image: '/images/cij-uniwell-1930.jpg',
        brochure: '/brochures/uniwell-1920-1930-cij.pdf'
      },
      {
        id: 'uniwell-1810',
        name: 'Uniwell 1810 CIJ',
        subtitle: 'Reliable Standard Model',
        maxSpeed: '250 m/min',
        lines: '1-5 lignes',
        nozzle: '70μ nozzles',
        description: 'Imprimante CIJ Uniwell 1810 fiable et économique avec design allemand original et composants premium pour usage industriel standard.',
        features: [
          'Vitesse standard: 250m/min (5x5 single line)',
          'Nozzles 70μ pour encre noire',
          'Design allemand original premium',
          'Système d\'encre simple et économique',
          'Android OS pour maintenance facile',
          'Applications alimentaires et construction',
          'Excellent rapport qualité-prix'
        ],
        applications: ['Industrie alimentaire', 'Boissons', 'Produits chimiques', 'Construction'],
        compatibility: ['Encres économiques', 'Supports standards', 'Usage intensif'],
        price: 'Sur devis',
        image: '/images/cij-uniwell-1810.png',
        brochure: '/brochures/rottweil-uniwell-1810-cij.pdf'
      }
    ],
    'TIJ': [
      {
        id: 'mxh-cartridge',
        name: 'Rottweil MXH Cartouche TIJ',
        subtitle: 'Performance Économique',
        maxSpeed: '45 m/min',
        resolution: '1200x600 DPI',
        cartridge: 'Encre noire',
        description: 'Cartouche jet d\'encre thermique MXH offrant un excellent rapport qualité-prix pour le marquage standard.',
        features: [
          'Vitesse d\'impression jusqu\'à 45 m/min',
          'Résolution 1200x600 DPI haute qualité',
          'Encre à base d\'eau sans odeur',
          'Installation rapide et simple',
          'Maintenance minimale requise',
          'Compatible environnement alimentaire'
        ],
        applications: ['Marquage日期', 'Codes barres', 'Textes simples', 'Etiquettes produits'],
        compatibility: ['Papiers couchés', 'Cartons légers', 'Etiquettes auto-adhésives'],
        price: 'Sur devis',
        image: '/images/tij-mxh-cartridge.jpg',
        brochure: '/brochures/rottweil-mxh-tij.pdf'
      },
      {
        id: 'mxt-cartridge',
        name: 'Rottweil MXT Cartouche TIJ',
        subtitle: 'Polyvalence Avancée',
        maxSpeed: '60 m/min',
        resolution: '1200x1200 DPI',
        cartridge: 'Encre noire/rouge',
        description: 'Cartouche jet d\'encre thermique MXT polyvalente pour applications de marquage exigeantes et multi-couleurs.',
        features: [
          'Vitesse d\'impression jusqu\'à 60 m/min',
          'Résolution 1200x1200 DPI ultra-fine',
          'Encres noire et rouge disponibles',
          'Technologie d\'encrage avancée',
          'Qualité d\'impression professionnelle',
          'Stabilité de fonctionnement supérieure'
        ],
        applications: ['Marquage日期', 'Codes QR', 'Logo et texte', 'Applications industriels'],
        compatibility: ['Papiers spéciaux', 'Cartons résistants', 'Films plastiques', 'Verre'],
        price: 'Sur devis',
        image: '/images/tij-mxt-mxp-cartridge.jpg',
        brochure: '/brochures/rottweil-mxt-mxp-tij.pdf'
      },
      {
        id: 'mxp-cartridge',
        name: 'Rottweil MXP Cartouche TIJ',
        subtitle: 'Performance Premium',
        maxSpeed: '80 m/min',
        resolution: '1200x2400 DPI',
        cartridge: 'Encre multi-couleurs',
        description: 'Cartouche jet d\'encre thermique MXP haut de gamme pour applications de marquage de précision et haute vitesse.',
        features: [
          'Vitesse d\'impression jusqu\'à 80 m/min',
          'Résolution 1200x2400 DPI exceptionnelle',
          'Technologie d\'impression ultra-précise',
          'Encres haute performance multi-couleurs',
          'Fiabilité et durabilité maximales',
          'Efficacité de production optimale'
        ],
        applications: ['Marquage日期 haute vitesse', 'Graphismes complexes', 'Codes à barres dens', 'Applications pharmaceutiques'],
        compatibility: ['Tous supports', 'Matériaux spéciaux', 'Environnements exigeants', 'Industries réglementées'],
        price: 'Sur devis',
        image: '/images/tij-mxt-mxp-cartridge.jpg',
        brochure: '/brochures/rottweil-mxt-mxp-tij.pdf'
      }
    ],
    'LASER': [
      {
        id: 'mlf-530-550',
        name: 'Rottweil MLF 530/550',
        subtitle: 'Laser Fibrique Permanent',
        maxPower: '30W/50W',
        wavelength: '1064nm',
        accuracy: '±0.003mm',
        description: 'Laser de marquage fibrinque haute performance pour marquage permanent sur emballages flexibles, plastiques et métaux.',
        features: [
          'Puissance: 30W (MLF 530) / 50W (MLF 550)',
          'Durée de vie laser: >10,000 heures',
          'Vitesse de marquage: ≤12,000mm/s',
          'Interface tactile 10.2" intuitive',
          'Cooling par air, maintenance réduite',
          'Logiciel multilingue (FR/EN/DE/ES/AR...)',
          'Aucun consommable requis',
          'Système Linux intégré'
        ],
        applications: ['Emballages flexibles', 'Plastiques PE/PP', 'Métaux', 'Traçabilité produits', 'Industries alimentaires/cosmétiques'],
        compatibility: ['Marquage permanent haute contraste', 'Labels plus propres que CO2 sur matériaux non-métalliques', 'Formats supportés: BMP, DXF, HPGL, JPEG, PLT'],
        price: 'Sur devis',
        image: '/images/mlf-fiber-laser.png',
        brochure: '/brochures/rottweil-mlf-530-550-fiber-laser.pdf'
      },
      {
        id: 'mlu-805-810',
        name: 'Rottweil MLU 805/810',
        subtitle: 'Laser UV Précision',
        maxPower: '5W/10W',
        wavelength: '355nm',
        accuracy: '±0.001mm',
        description: 'Laser de marquage UV de dernière génération, optimisé pour matériaux fins avec contrôle vectoriel intelligent.',
        features: [
          'Puissance: 5W (805) / 10W (810)',
          'Longueur d\'onde: 355nm UV',
          'Durée de vie laser: >20,000-30,000 heures',
          'Algorithme de contrôle vectoriel intelligent',
          'Refroidissement par eau (avec chilleur)',
          'Excellent pour matériaux fins',
          'Interface tactile 10.2" + assistant intégré',
          'Précision: ±0.001mm, ligne min: 0.01mm'
        ],
        applications: ['Machines d\'emballage', 'Matériaux fins', 'Anti-contrefaçon', 'Anti-piratage', 'Traçabilité permanente'],
        compatibility: ['Matériaux très fins', 'Films minces', 'Marquage haute précision', 'Traçabilité anti-contrefaçon'],
        price: 'Sur devis',
        image: '/images/mlu-uv-laser.png',
        brochure: '/brochures/rottweil-mlu-805-810-uv-laser.pdf'
      },
      {
        id: 'mlc-340-360',
        name: 'Rottweil MLC 340/360',
        subtitle: 'Laser CO2 Industriel',
        maxPower: '40W/60W',
        wavelength: '10.6μm',
        accuracy: '±0.01mm',
        description: 'Système laser CO2 avec générateur RF scellé, marquéage permanent haute qualité sur lignes de convoyage.',
        features: [
          'Puissance: 40W (340) / 60W (360)',
          'Générateur laser CO2 RF scellé',
          'Longueur d\'onde: 10.6μm (standard), 10.2/9.3μm (optionnel)',
          'Algorithme de contrôle vectoriel intelligent',
          'Vitesse de marquage: ≤12,000mm/s',
          'Refroidissement par air',
          'Interface tactile 10.2" intuitive',
          'Marquage haute vitesse et contraste'
        ],
        applications: ['Lignes de convoyage', 'Machines d\'emballage', 'Systèmes anti-contrefaçon', 'Anti-piratage', 'Traçabilité industrielle'],
        compatibility: ['Marquage permanent', 'Haute performance sur lignes de production', 'Marquage haute vitesse', 'Matériaux divers'],
        price: 'Sur devis',
        image: '/images/mlc-co2-laser.png',
        brochure: '/brochures/rottweil-mlc-340-360-co2-laser.pdf'
      },
      {
        id: 'handheld-laser-fiber',
        name: 'Rottweil Handheld Laser Fiber',
        subtitle: 'Portable Precision Marking',
        maxPower: '20W',
        wavelength: '1064nm',
        accuracy: '±0.01mm',
        description: 'Laser de marquage fibré portable et ergonomique pour marquage permanent haute précision sur surfaces complexes et difficiles d\'accès.',
        features: [
          'Puissance: 20W laser fibré portable',
          'Conception ergonomique et légère',
          'Longueur d\'onde: 1064nm haute performance',
          'Précision de marquage: ±0.01mm',
          'Interface tactile intuitive',
          'Batterie longue durée rechargeable',
          'Refroidissement par air efficace',
          'Transport facile et maintenance minimale'
        ],
        applications: ['Marquage sur site', 'Maintenance industrielle', 'Pièces détachées', 'Marquage temporaire', 'Contrôle qualité', 'Identification portable'],
        compatibility: ['Métaux (acier, inox, aluminium)', 'Plastiques PE/PP', 'Surfaces irrégulières', 'Pièces de grande taille', 'Environnements difficiles d\'accès'],
        price: 'Sur devis',
        image: '/images/laser-rotweil-handheld-fiber.jpg',
        brochure: '/brochures/rottweil-handheld-laser-fiber.pdf'
      }
    ],
    'TTO': [
      {
        id: 'rottweil-tto-ruban',
        name: 'Rottweil TTO Ruban',
        subtitle: 'Impression Thermique Continue',
        maxSpeed: '800 mm/s',
        printWidth: '107mm',
        resolution: '300 DPI',
        temperature: '160-200°C',
        description: 'Système d\'impression thermique TTO professionnel pour marquage intermittent et continu sur matériaux flexibles et étiquettes.',
        features: [
          'Impression thermique directe haute résolution',
          'Vitesse d\'impression intermittente: 100 mm/s à 400 mm/s',
          'Vitesse d\'impression continue: jusqu\'à 800 mm/s (32mm et 53mm) / 500 mm/s (107mm)',
          'Largeur d\'impression: 32mm, 53mm ou 107mm selon la tête utilisée',
          'Interface tactile intuitive',
          'Système de ruban adaptatif',
          'Maintenance réduite et simplifiée',
          'Vitesse maximum: 48 m/min'
        ],
        applications: ['Marquage date limite', 'Etiquetage production', 'Traçabilité alimentaire', 'Emballages flexibles', 'Etiquetage pharmaceutical'],
        compatibility: ['Films PE/PP', 'Etiquettes auto-adhésives', 'Papiers traités thermique', 'Films laminés'],
        price: 'Sur devis',
        image: '/images/tto-ruban.jpg',
        brochure: '/brochures/rottweil-tto-ruban.pdf'
      }
    ],
    'DOD': [
      {
        id: 'dod-online-industrial',
        name: 'Rottweil DOD Online',
        subtitle: 'Production Continue',
        maxSpeed: '180 m/min',
        printWidth: '108mm',
        resolution: '360 DPI',
        nozzleCount: '512 nozzles',
        description: 'Système d\'impression Drop On Demand industriel pour production continue haute vitesse sur différents supports.',
        features: [
          'Impression Drop On Demand haute résolution',
          'Vitesse d\'impression: jusqu\'à 180 m/min',
          'Largeur d\'impression: jusqu\'à 108mm',
          'Système à 512 buses pour qualité exceptionnelle',
          'Résolution: 360 DPI pour textes et codes-barres précis',
          'Intégration facile en ligne de production',
          'Maintenance simplifiée avec système d\'autonettoyage'
        ],
        applications: ['Production industrielle continue', 'Marquage codes-barres', 'Etiquetage palettes', 'Traçabilité logistique', 'Industrie agroalimentaire'],
        compatibility: ['Cartons ondulés', 'Etiquettes en papier', 'Films plastiques', 'Papiers kraft', 'Supports poreux et non-poreux'],
        price: 'Sur devis',
        image: '/images/dod-online-industrial.jpg',
        brochure: '/brochures/rottweil-online-dod.pdf'
      },
      {
        id: 'dod-handheld-portable',
        name: 'Rottweil DOD Handheld',
        subtitle: 'Portable & Flexible',
        maxSpeed: '60 m/min',
        printWidth: '54mm',
        resolution: '300 DPI',
        nozzleCount: '128 nozzles',
        description: 'Imprimante Drop On Demand portable pour marquage sur demande dans divers environnements de travail.',
        features: [
          'Impression Drop On Demand portable',
          'Vitesse d\'impression: jusqu\'à 60 m/min',
          'Largeur d\'impression: jusqu\'à 54mm',
          'Système à 128 buses optimisé',
          'Résolution: 300 DPI pour détails nets',
          'Conception ergonomique portable',
          'Batterie longue durée et recharge rapide'
        ],
        applications: ['Marquage sur site', 'Etiquetage temporaire', 'Maintenance industrielle', 'Laboratoires', 'Stockage et entreposage'],
        compatibility: ['Cartons', 'Bois', 'Métaux peints', 'Plastiques', 'Surfaces poreuses et semi-poreuses'],
        price: 'Sur devis',
        image: '/images/dod-handheld-portable.jpg',
        brochure: '/brochures/rottweil-handhold-dod.pdf'
      }
    ],
    'CONSUMABLES': [
      {
        id: 'ink-black',
        name: 'Consommables Industriels',
        subtitle: 'Qualité Professionnelle',
        type: 'Encres certifiées pour usage alimentaire',
        volume: 'Gamme complète',
        drying: 'Haute performance',
        description: 'Gamme complète de consommables industriels. Encres certifiées pour usage alimentaire, rubans thermiques haute performance, cartouches compatibles multiples.',
        features: [
          'Encres certifiées pour usage alimentaire',
          'Rubans thermiques haute performance',
          'Cartouches compatibles multiples',
          'Encres spéciales (UV, indelibles)',
          'Durabilité et qualité garanties',
          'Stock permanent disponible',
          'Livraison rapide en Tunisie',
          'Support technique inclus'
        ],
        applications: ['Alimentaire', 'Cosmétiques', 'Chimique', 'Pharmaceutique', 'Industrie textile', 'Automobile'],
        compatibility: ['Métaux', 'Plastiques', 'Papiers', 'Verres', 'Films', 'Cartons'],
        price: 'Sur devis',
        image: '/consumables-new.png'
      }
    ]
  };

  const comparisonData = [
    {
      feature: 'Vitesse d\'impression',
      cij: '250-500 m/min',
      laser: 'Immédiat',
      tto: '300 m/min',
      tij: '60 m/min'
    },
    {
      feature: 'Qualité de marquage',
      cij: 'Excellente 70μ-40μ',
      laser: 'Permanent',
      tto: 'Haute 300 DPI',
      tij: '1200x600 DPI'
    },
    {
      feature: 'Coût d\'exploitation',
      cij: 'Faible (encre + solvant)',
      laser: 'Très faible (consommation)',
      tto: 'Moyen (ruban + énergie)',
      tij: 'Cartouches'
    },
    {
      feature: 'Maintenance',
      cij: 'Entretien régulier',
      laser: 'Minimal',
      tto: 'Périodique',
      tij: 'Cartouches simples'
    },
    {
      feature: 'Applications',
      cij: 'Universelle',
      laser: 'Permanent/Durable',
      tto: 'Films/Cartons',
      tij: 'Léger/Simple'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="py-24 bg-gradient-to-br from-brand-cyan-50 to-brand-magenta-50">
        <div className="max-w-hero mx-auto px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-display-xl font-bold text-neutral-900 mb-6">
              Nos Solutions d'Impression Industrielle
            </h1>
            <p className="text-body-xl text-neutral-700 max-w-3xl mx-auto">
              Une gamme complète d'équipements d'impression et de marquage industriel, 
              adaptés aux besoins spécifiques de chaque secteur d'activité.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="py-12 bg-white border-b border-neutral-200">
        <div className="max-w-hero mx-auto px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-3 px-6 py-3 rounded-full border-2 transition-all duration-200 shadow-sm hover:shadow-md ${
                  activeCategory === category.id
                    ? 'bg-brand-cyan-600 text-white border-brand-cyan-600 shadow-lg'
                    : 'bg-white text-neutral-700 border-neutral-300 hover:border-brand-cyan-600 hover:text-brand-cyan-600'
                }`}
              >
                <motion.div
                  whileHover={{ rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <category.icon className="w-5 h-5" />
                </motion.div>
                <div className="text-left">
                  <div className="font-semibold">{category.name}</div>
                  <div className="text-xs opacity-80">{category.description}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24">
        <div className="max-w-hero mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {products[activeCategory as keyof typeof products]?.map((product, index) => (
              <motion.div
                key={product.id}
                className="card group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="card-media">
                  <div className="w-full h-48 overflow-hidden rounded-t-xl relative">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        // Fallback to gradient if image fails to load
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <div className="hidden w-full h-48 bg-gradient-to-br from-brand-cyan-100 to-brand-magenta-100 flex items-center justify-center">
                      <Printer className="w-16 h-16 text-brand-cyan-600" />
                    </div>
                  </div>
                  <div className="card-overlay opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <motion.button 
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="btn btn-primary shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
                      onClick={() => {
                        if (product.brochure) {
                          // Create download link for PDF
                          const link = document.createElement('a');
                          link.href = product.brochure;
                          link.download = `${product.name.replace(/\s+/g, '_').toLowerCase()}_brochure.pdf`;
                          link.target = '_blank';
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }
                      }}
                    >
                      <ArrowRight className="w-4 h-4 mr-2" />
                      Télécharger Brochure
                    </motion.button>
                  </div>
                </div>

                <div className="card-content">
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium text-brand-cyan-600 bg-brand-cyan-50 px-2 py-1 rounded">
                        {activeCategory}
                      </span>
                      <span className="text-xs text-neutral-500">•</span>
                      <span className="text-xs text-neutral-500">{product.subtitle}</span>
                    </div>
                    <h3 className="card-title">{product.name}</h3>
                    <p className="card-description mt-2">{product.description}</p>
                  </div>

                  {/* Technical Specifications */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {activeCategory === 'CIJ' && (
                      <>
                        <div className="bg-brand-cyan-50 p-3 rounded-lg text-center">
                          <div className="text-xs text-neutral-500 mb-1">Vitesse Max</div>
                          <div className="text-sm font-semibold text-brand-cyan-700">{product.maxSpeed}</div>
                        </div>
                        <div className="bg-brand-cyan-50 p-3 rounded-lg text-center">
                          <div className="text-xs text-neutral-500 mb-1">Lignes</div>
                          <div className="text-sm font-semibold text-brand-cyan-700">{product.lines}</div>
                        </div>
                      </>
                    )}
                    {activeCategory === 'TIJ' && (
                      <>
                        <div className="bg-brand-cyan-50 p-3 rounded-lg text-center">
                          <div className="text-xs text-neutral-500 mb-1">Résolution</div>
                          <div className="text-sm font-semibold text-brand-cyan-700">{product.resolution}</div>
                        </div>
                        <div className="bg-brand-cyan-50 p-3 rounded-lg text-center">
                          <div className="text-xs text-neutral-500 mb-1">Vitesse</div>
                          <div className="text-sm font-semibold text-brand-cyan-700">{product.maxSpeed}</div>
                        </div>
                      </>
                    )}
                    {activeCategory === 'LASER' && (
                      <>
                        <div className="bg-brand-cyan-50 p-3 rounded-lg text-center">
                          <div className="text-xs text-neutral-500 mb-1">Puissance</div>
                          <div className="text-sm font-semibold text-brand-cyan-700">{product.maxPower}</div>
                        </div>
                        <div className="bg-brand-cyan-50 p-3 rounded-lg text-center">
                          <div className="text-xs text-neutral-500 mb-1">Précision</div>
                          <div className="text-sm font-semibold text-brand-cyan-700">{product.accuracy}</div>
                        </div>
                      </>
                    )}
                    {activeCategory === 'TTO' && (
                      <>
                        <div className="bg-brand-cyan-50 p-3 rounded-lg text-center">
                          <div className="text-xs text-neutral-500 mb-1">Vitesse</div>
                          <div className="text-sm font-semibold text-brand-cyan-700">{product.maxSpeed}</div>
                        </div>
                        <div className="bg-brand-cyan-50 p-3 rounded-lg text-center">
                          <div className="text-xs text-neutral-500 mb-1">Largeur</div>
                          <div className="text-sm font-semibold text-brand-cyan-700">{product.printWidth}</div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-neutral-900 mb-3">Caractéristiques Clés</h4>
                    <div className="space-y-2">
                      {product.features.slice(0, 3).map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-semantic-success-600 flex-shrink-0" />
                          <span className="text-sm text-neutral-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-xs text-neutral-500">Prix</div>
                        <div className="text-lg font-semibold text-brand-cyan-600">{product.price}</div>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <motion.div whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }}>
                        <motion.button
                          className="btn btn-secondary btn-sm flex-1 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                          onClick={() => {
                            if (product.brochure) {
                              // Create download link for PDF
                              const link = document.createElement('a');
                              link.href = product.brochure;
                              link.download = `${product.name.replace(/\s+/g, '_').toLowerCase()}_brochure.pdf`;
                              link.target = '_blank';
                              document.body.appendChild(link);
                              link.click();
                              document.body.removeChild(link);
                            }
                          }}
                        >
                          Détails
                        </motion.button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }}>
                        <Link 
                          to="/fr/contact"
                          className="btn btn-primary btn-sm flex-1 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                        >
                          Devis
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Comparison */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-hero mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-display-lg font-bold text-neutral-900 mb-6">
              Comparaison des Technologies
            </h2>
            <p className="text-body-lg text-neutral-700 max-w-3xl mx-auto">
              Découvrez les avantages de chaque technologie d'impression pour choisir 
              la solution parfaitement adaptée à vos besoins industriels.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-100">
                  <tr>
                    <th className="text-left p-4 font-semibold text-neutral-900">Critère</th>
                    <th className="text-center p-4 font-semibold text-brand-cyan-600">CIJ</th>
                    <th className="text-center p-4 font-semibold text-brand-magenta-600">Laser</th>
                    <th className="text-center p-4 font-semibold text-brand-yellow-500">TTO</th>
                    <th className="text-center p-4 font-semibold text-neutral-600">TIJ</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={row.feature} className={index % 2 === 0 ? 'bg-neutral-50' : 'bg-white'}>
                      <td className="p-4 font-medium text-neutral-900">{row.feature}</td>
                      <td className="p-4 text-center text-neutral-700">{row.cij}</td>
                      <td className="p-4 text-center text-neutral-700">{row.laser}</td>
                      <td className="p-4 text-center text-neutral-700">{row.tto}</td>
                      <td className="p-4 text-center text-neutral-700">{row.tij}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center mt-8">
            <motion.div
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link 
                to="/fr/contact"
                className="btn btn-primary hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                Conseil Technique Gratuit
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-brand-cyan-600 to-brand-magenta-600 text-white">
        <div className="max-w-hero mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-display-lg font-bold text-black mb-6">
              Besoin d'un Conseil Technique ?
            </h2>
            <p className="text-body-xl text-black mb-8 max-w-3xl mx-auto">
              Nos experts vous accompagne dans le choix de la technologie d'impression 
              la mieux adaptée à vos applications industrielles spécifiques.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link 
                  to="/fr/contact"
                  className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition-colors duration-300 shadow-lg hover:shadow-xl"
                >
                  Demander un Conseil
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                <a 
                  href="https://wa.me/21699194870?text=Bonjour%2C%20je%20souhaite%20des%20conseils%20sur%20le%20choix%20de%20technologie%20d%27impression."
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition-colors duration-300 shadow-lg hover:shadow-xl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat WhatsApp
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}