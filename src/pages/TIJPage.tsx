import React from 'react';
import { ProductPage } from './ProductPage';

export function TIJPage() {
  return (
    <ProductPage
      productName="Imprimantes TIJ"
      productDescription="Technologie Thermal Ink Jet pour une impression haute qualité et économie d'encre sur cartons, étiquettes et matériaux poreux."
      features={[
        "Technologie Thermal Ink Jet",
        "Impression haute définition",
        "Économique en encre et maintenance",
        "Qualité photographique possible",
        "Impression sur matériaux poreux",
        "Interface USB plug-and-play",
        "Compacité exceptionnelle",
        "Impression couleur riche"
      ]}
      applications={[
        "Impression sur cartons",
        "Marquage sur étiquettes",
        "Impression sur papier",
        "Développement photographique",
        "Impression de graphismes",
        "Personnalisation de produits",
        "Impression marketing",
        "Traçabilité visuelle"
      ]}
      technicalSpecs={[
        "Résolution: jusqu'à 1600 DPI",
        "Vitesse: jusqu'à 60 pages/min",
        "Cartouches: 4 à 6 couleurs",
        "Interface: USB 3.0",
        "Formats: A4, A3, photo",
        "Type d'encre: Pigment, dye",
        "Température: 15-35°C",
        "Dimensions: variables par modèle"
      ]}
      imageUrl="/images/tij-mxh-cartridge.png"
      brochureUrl="/brochures/rottweil-mxh-tij.pdf"
    />
  );
}