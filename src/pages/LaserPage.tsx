import React from 'react';
import { ProductPage } from './ProductPage';

export function LaserPage() {
  return (
    <ProductPage
      productName="Marquage Laser"
      productDescription="Technologies laser de pointe pour un marquage permanent et haute précision sur métaux, plastiques et matériaux composites."
      features={[
        "Technologies CO2, Fiber et UV disponibles",
        "Marquage permanent et indelible",
        "Précision micrométrique",
        "Vitesse d'impression élevée",
        "Faible consommation d'énergie",
        "Maintenance minimale",
        "Intégration facile en ligne de production",
        "Logiciel de conception avancé"
      ]}
      applications={[
        "Gravure de séries et références",
        "Marquage de numéros de série",
        "Gravaures décoratives et industrielles",
        "Codage de sécurité et traçabilité",
        "Découpe laser de précision",
        "Perçage micro-trous",
        "Marquage médical et pharmaceutical",
        "Industrie automobile et aéronautique"
      ]}
      technicalSpecs={[
        "Puissance laser: 10W à 100W",
        "Précision: ±0.01mm",
        "Vitesse: jusqu'à 7000mm/s",
        "Zone de travail: 100x100 à 300x300mm",
        "Longueur d'onde: 9.3µm, 10.6µm, 1064nm",
        "Interface: Ethernet, USB",
        "Refroidissement: Air ou eau",
        "Durée de vie: >100,000 heures"
      ]}
      imageUrl="/images/mlf-fiber-laser.png"
      brochureUrl="/brochures/rottweil-mlf-530-550-fiber-laser.pdf"
    />
  );
}