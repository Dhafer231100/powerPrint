import React from 'react';
import { ProductPage } from './ProductPage';

export function TTOPage() {
  return (
    <ProductPage
      productName="Systèmes TTO"
      productDescription="Systèmes de transfert thermique pour une impression nette et durable sur films flexibles, étiquettes et packaging."
      features={[
        "Impression haute résolution sur films",
        "Transfert thermique efficace",
        "Large gamme de rubans compatibles",
        "Interface utilisateur conviviale",
        "Maintenance simplifiée",
        "Compact et fiable",
        "Intégration en ligne de production",
        "Impression multi-couleurs possible"
      ]}
      applications={[
        "Impression sur films plastiques",
        "Marquage d'étiquettes autocollantes",
        "Impression sur sachets et sacs",
        "Étiquetage de produits industriels",
        "Impression de dates de péremption",
        "Marquage de codes-barres",
        "Identification de produits chimiques",
        "Étiquetage logistique"
      ]}
      technicalSpecs={[
        "Résolution: 203, 300, 600 DPI",
        "Vitesse: jusqu'à 300mm/s",
        "Largeur d'impression: 53 à 108mm",
        "Température: 40-225°C",
        "Interface: RS232, USB, Ethernet",
        "Mémoire: 128MB intégrée",
        "Rubans: cire, cire/résine, résine",
        "Dimensions: variables selon modèle"
      ]}
      imageUrl="/images/tto-compact-blue.png"
      brochureUrl="/brochures/rottweil-tto-ruban.pdf"
    />
  );
}