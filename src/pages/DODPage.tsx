import React from 'react';
import { ProductPage } from './ProductPage';

export function DODPage() {
  return (
    <ProductPage
      productName="Imprimantes DOD"
      productDescription="Systèmes de jet d'encre à la demande pour une impression économique et versatile sur diverses surfaces et substrats."
      features={[
        "Technologie Drop-on-Demand",
        "Impression économique en consommables",
        "Polyvalente sur multiples surfaces",
        "Têtes d'impression résistantes",
        "Interface simple d'utilisation",
        "Maintenance réduite",
        "Compact et portable disponible",
        "Impression monochrome et couleur"
      ]}
      applications={[
        "Impression sur carton et papier",
        "Marquage sur bois et MDF",
        "Impression sur surfaces poreuses",
        "Étiettage de palettes",
        "Impression de codes couleur",
        "Marquage décoratif et industriel",
        "Personnalisation de produits",
        "Impression publicitaire"
      ]}
      technicalSpecs={[
        "Résolution: 600 DPI",
        "Vitesse: jusqu'à 300m/min",
        "Gouttes: 1.5 à 21 pL",
        "Têtes: 1 à 8 canaux",
        "Encres: Pigment, colorantes",
        "Interface: Ethernet, USB",
        "Température: 10-40°C",
        "Humidité: 20-80% HR"
      ]}
      imageUrl="/images/dod-handheld-portable.png"
      brochureUrl="/brochures/rottweil-handhold-dod.pdf"
    />
  );
}