import React from 'react';
import { ArrowLeft, Download, Phone, MessageCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductModel {
  name: string;
  description: string;
  imageUrl: string;
  keyFeatures: string[];
  specifications: string[];
  brochureUrl?: string;
}

export function CIJPage() {
  const productModels: ProductModel[] = [
    {
      name: "Uniwell 1810 CIJ",
      description: "Système d'impression continue par jet d'encre haute résolution, idéal pour les applications industrielles standard.",
      imageUrl: "/images/cij-uniwell-1810.png",
      keyFeatures: [
        "Impression haute résolution jusqu'à 1200 DPI",
        "Vitesse d'impression jusqu'à 400 m/min",
        "Interface utilisateur intuitive LCD",
        "Maintenance réduite et fiable",
        "Encres spécialisées disponibles",
        "Connectivité Ethernet et USB"
      ],
      specifications: [
        "Résolution: 70 à 1200 DPI",
        "Vitesse: 50 à 400 m/min",
        "Hauteur d'impression: 1.4 à 8.5 mm",
        "Connectivité: Ethernet, USB, RS232",
        "Interface: LCD couleur tactile",
        "Température: 5-45°C"
      ],
      brochureUrl: "/brochures/rottweil-uniwell-1810-cij.pdf"
    },
    {
      name: "Uniwell 1830 CIJ",
      description: "Imprimante CIJ avancée avec capacités d'impression multi-lignes et fonctionnalités étendues.",
      imageUrl: "/images/cij-uniwell-1830.png",
      keyFeatures: [
        "Impression multi-lignes jusqu'à 4 lignes",
        "Vitesse d'impression jusqu'à 500 m/min",
        "Interface avancée avec programmation",
        "Détection automatique de substrat",
        "Encres à séchage rapide",
        "Connectivité complète et réseau"
      ],
      specifications: [
        "Résolution: 70 à 1200 DPI",
        "Vitesse: 50 à 500 m/min",
        "Hauteur d'impression: 1.4 à 12.7 mm",
        "Lignes d'impression: 1 à 4 lignes",
        "Connectivité: Ethernet, USB, RS232, WiFi",
        "Interface: LCD couleur tactile avancée"
      ],
      brochureUrl: "/brochures/rottweil-uniwell-1830-cij.pdf"
    },
    {
      name: "Uniwell 1850 CIJ",
      description: "Système CIJ haute performance pour applications exigeantes avec impression ultra-rapide.",
      imageUrl: "/images/cij-uniwell-1850.png",
      keyFeatures: [
        "Impression ultra-rapide jusqu'à 600 m/min",
        "Résolution exceptionnelle jusqu'à 1200 DPI",
        "Impression sur surfaces difficiles",
        "Système de nettoyage automatique",
        "Encres、食品-safe et indelibles",
        "Monitoring en temps réel"
      ],
      specifications: [
        "Résolution: 70 à 1200 DPI",
        "Vitesse: 50 à 600 m/min",
        "Hauteur d'impression: 1.4 à 12.7 mm",
        "Types d'encres: Pigment, alimentaire, indelible",
        "Interface: Écran tactile couleur haute résolution",
        "Connectivité: Ethernet, USB, RS232, WiFi, Bluetooth"
      ],
      brochureUrl: "/brochures/rottweil-uniwell-1850-cij.pdf"
    },
    {
      name: "Uniwell 1860 CIJ",
      description: "Solution CIJ premium avec fonctionnalités intelligentes et connectivité avancée pour l'Industrie 4.0.",
      imageUrl: "/images/cij-uniwell-1860.png",
      keyFeatures: [
        "Intelligence artificielle intégrée",
        "Impression jusqu'à 600 m/min",
        "Prédiction de maintenance",
        "Interface IoT et cloud",
        "Impression sur tous types de matériaux",
        "Conformité alimentaire totale"
      ],
      specifications: [
        "Résolution: 70 à 1200 DPI",
        "Vitesse: 50 à 600 m/min",
        "Hauteur d'impression: 1.4 à 12.7 mm",
        "Intelligence: IA et machine learning",
        "Connectivité: Ethernet, USB, RS232, WiFi, 4G",
        "Interface: Écran tactile 10 pouces"
      ],
      brochureUrl: "/brochures/rottweil-uniwell-1860-cij.pdf"
    },
    {
      name: "Uniwell 1940 CIJ",
      description: "Système CIJ industriel robuste conçu pour les environnements de production exigeants avec performance exceptionnelle.",
      imageUrl: "/images/cij-uniwell-1940.jpg",
      keyFeatures: [
        "Construction industrielle renforcée",
        "Impression haute vitesse jusqu'à 600 m/min",
        "Résolution jusqu'à 1200 DPI",
        "Impression multi-lignes avancée",
        "Système de diagnostic intégré",
        "Résistance aux conditions difficiles"
      ],
      specifications: [
        "Résolution: 70 à 1200 DPI",
        "Vitesse: 50 à 600 m/min",
        "Hauteur d'impression: 1.4 à 12.7 mm",
        "Lignes d'impression: 1 à 5 lignes",
        "Connectivité: Ethernet, USB, RS232, WiFi",
        "Interface: LCD couleur tactile robuste"
      ],
      brochureUrl: "/brochures/rottweil-uniwell-1940-cij.pdf"
    },
    {
      name: "Uniwell 1920 CIJ",
      description: "Système CIJ avec technologie d'encre double innovante permettant l'impression simultanée de deux couleurs pour un marquage unique et polyvalent.",
      imageUrl: "/images/cij-uniwell-1920.jpg",
      keyFeatures: [
        "Technologie d'encre double unique",
        "Impression simultanée de deux couleurs",
        "Vitesse d'impression jusqu'à 400 m/min",
        "Interface Android 10.1\" tactile",
        "Système Double Auto Flush-Nozzle",
        "Support multi-langues complet"
      ],
      specifications: [
        "Résolution: 70 à 1200 DPI",
        "Vitesse: 50 à 400 m/min",
        "Hauteur d'impression: 1.4 à 8.5 mm",
        "Encre: Double-couleur simultanée",
        "Interface: Android 10.1\" tactile",
        "Connectivité: Ethernet, USB, RS232, WiFi"
      ],
      brochureUrl: "/brochures/uniwell-1920-1930-cij.pdf"
    },
    {
      name: "Uniwell 1930 CIJ",
      description: "Imprimante CIJ avancée avec système d'encre double et capacités multi-lignes pour applications industrielles complexes et exigeantes.",
      imageUrl: "/images/cij-uniwell-1930.jpg",
      keyFeatures: [
        "Système d'encre double avancé",
        "Impression multi-lignes jusqu'à 8 lignes",
        "Vitesse d'impression jusqu'à 450 m/min",
        "88k resonator haute performance",
        "Interface Android professionnelle",
        "Résolution exceptionnelle 48 dots"
      ],
      specifications: [
        "Résolution: 70 à 1200 DPI",
        "Vitesse: 50 à 450 m/min",
        "Hauteur d'impression: 1.4 à 12.7 mm",
        "Lignes d'impression: 1 à 8 lignes",
        "Encre: Double-couleur avancée",
        "Interface: Android tactile professionnelle"
      ],
      brochureUrl: "/brochures/uniwell-1920-1930-cij.pdf"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-brand-cyan-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <Link to="/fr/produits" className="hover:text-brand-cyan-600">Produits</Link>
            <span>/</span>
            <span className="text-neutral-900">Imprimantes CIJ</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center gap-2 mb-4">
            <Link 
              to="/fr/produits" 
              className="flex items-center gap-1 text-brand-cyan-400 hover:text-brand-cyan-300"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux Produits
            </Link>
          </div>
          <h1 className="text-5xl font-bold mb-6">Imprimantes CIJ Uniwell</h1>
          <p className="text-xl text-neutral-300 max-w-3xl">
            Gamme complète de systèmes d'impression continue par jet d'encre haute performance 
            pour un marquage industriel précis et fiable sur tous types de surfaces.
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {productModels.map((model, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
              {/* Product Image */}
              <div className="bg-neutral-100 p-8 flex items-center justify-center">
                <img 
                  src={model.imageUrl} 
                  alt={model.name}
                  className="max-h-64 w-auto object-contain"
                />
              </div>
              
              {/* Product Info */}
              <div className="p-8">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">{model.name}</h2>
                <p className="text-neutral-600 mb-6">{model.description}</p>
                
                {/* Key Features */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-neutral-900 mb-3">Caractéristiques Principales</h3>
                  <ul className="space-y-2">
                    {model.keyFeatures.slice(0, 4).map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-brand-cyan-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-neutral-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Specifications */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-neutral-900 mb-3">Spécifications</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {model.specifications.slice(0, 3).map((spec, idx) => (
                      <div key={idx} className="text-sm text-neutral-600 border-l-2 border-brand-cyan-200 pl-3">
                        {spec}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a 
                    href={`https://wa.me/21694275084?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20${model.name.replace(/ /g, '%20')}.`}
                    className="btn bg-brand-cyan-600 hover:bg-brand-cyan-700 text-white text-center"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Demander un Devis
                  </a>
                  {model.brochureUrl && (
                    <a 
                      href={model.brochureUrl}
                      className="btn border border-brand-cyan-600 text-brand-cyan-600 hover:bg-brand-cyan-50 text-center"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Download className="w-4 h-4" />
                      Brochure
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* General Applications Section */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="bg-white rounded-xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6 text-center">
            Applications Typiques CIJ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Date et code de lot sur produits alimentaires",
              "Numérotation et codage industriel",
              "Marquage de codes-barres et QR codes",
              "Impression sur packaging et étiquettes",
              "Traçabilité pharmaceutical",
              "Marquage textile et cuir",
              "Identification d'automobiles",
              "Impression sur surfaces complexes"
            ].map((application, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-brand-cyan-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">{application}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-8 pb-16">
        <div className="bg-brand-cyan-600 text-white rounded-xl p-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Besoin d'un Conseil Expert ?</h2>
            <p className="text-xl text-brand-cyan-100 mb-8">
              Nos techniciens spécialisés vous aident à choisir la solution CIJ la plus adaptée à vos besoins industriels.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+21694275084"
                className="btn bg-white text-brand-cyan-600 hover:bg-neutral-100 inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                +216 94 275 084
              </a>
              <a 
                href="https://wa.me/21694275084?text=Bonjour%2C%20je%20cherche%20des%20informations%20sur%20les%20imprimantes%20CIJ%20Uniwell."
                className="btn bg-brand-cyan-700 text-white hover:bg-brand-cyan-800 inline-flex items-center justify-center gap-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5" />
                Chat WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}