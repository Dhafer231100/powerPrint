import React from 'react';
import { ProductPage } from './ProductPage';

export function ConsumablesPage() {
  return (
    <ProductPage
      productName="Encres, solvants et pièces de rechange"
      productDescription="Découvrez notre gamme complète de consommables de haute qualité, spécialement conçue pour les systèmes d'impression industrielle. PowerPrint vous propose des encres, solvants et pièces de rechange fiables qui garantissent des performances optimales et une longue durée de vie à vos équipements de marquage et de codage. Chaque produit est testé pour assurer une compatibilité maximale avec les environnements de production et lignes d'emballage les plus exigeants, garantissant des impressions nettes, durables et une réduction des arrêts de production.

Nos consommables vous permettent de maintenir une productivité élevée et une clarté d'impression constante, vous aidant à respecter les standards les plus élevés du secteur en matière d'efficacité et de fiabilité. Nous offrons un accompagnement personnalisé pour vous aider à choisir les produits adaptés à vos besoins spécifiques, soutenu par un service expert et une livraison rapide.

Optimisez vos opérations d'impression avec les consommables PowerPrint—votre partenaire de confiance pour des résultats constants."
      features={[
        "Encres certifiées pour usage alimentaire",
        "Rubans thermiques haute performance",
        "Cartouches compatibles multiples",
        "Encres spéciales (UV, indelibles)",
        "Durabilité et qualité garanties",
        "Stock permanent disponible",
        "Livraison rapide en Tunisie",
        "Support technique inclus"
      ]}
      applications={[
        "Impression CIJ (encres pigment, colorantes)",
        "Systèmes TTO (rubans cire, cire/résine, résine)",
        "Imprimantes TIJ (cartouches couleur et noir)",
        "Systèmes DOD (encres специаль)",
        "Marquage laser (consommables de maintenance)",
        "Impression industrielle (encres spécialisées)",
        "Applications alimentaires (encres certifiées)",
        "Usage général (consommables standards)"
      ]}
      technicalSpecs={[
        "CIJ: Encres pigment 25-35µl/min, colorantes 35-45µl/min",
        "TTO: Rubans Largeur 20-110mm, longueur jusqu'à 1000m",
        "TIJ: Cartouches 4 couleurs, capacité 150-500ml",
        "DOD: Encres Pigment, colorantes, spéciales 1.5-21pL",
        "Laser: Lamps, optique, consommables maintenance",
        "Certification alimentaire: FDA, EU, Halal disponibles",
        "Stock: Plus de 500 références disponibles",
        "Livraison: 24-48h en Tunisie"
      ]}
      imageUrl="/images/consumables-new.png"
    />
  );
}