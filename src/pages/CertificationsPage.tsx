import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Download, CheckCircle, ExternalLink } from 'lucide-react';

export function CertificationsPage() {
  const certifications = [
    {
      title: 'ISO 9001:2023 - Système de Management de la Qualité',
      description: 'Certification qualité internationale garantissant nos processus de management de la qualité selon les standards ISO 9001:2023.',
      year: '2023',
      status: 'Valid',
      downloadUrl: '/certifications/iso9001-2023.pdf',
      benefits: [
        'Amélioration continue des processus',
        'Satisfaction client garantie',
        'Réduction des non-conformités',
        'Processus documentés et contrôlés'
      ]
    },
    {
      title: 'EMS - Système de Management Environnemental',
      description: 'Certification environnementale prouvant notre engagement dans la gestion responsable des impacts environnementaux.',
      year: '2023',
      status: 'Valid',
      downloadUrl: '/certifications/ems-certification.pdf',
      benefits: [
        'Réduction de l\'empreinte carbone',
        'Gestion responsable des déchets',
        'Économies d\'énergie et de ressources',
        'Conformité réglementaire environnementale'
      ]
    },
    {
      title: 'CE Marking - Conformité Européenne',
      description: 'Marquage CE confirmant la conformité de nos produits avec les exigences européennes de sécurité et santé.',
      year: '2021',
      status: 'Valid',
      downloadUrl: '/certifications/ce-marking-2021.pdf',
      benefits: [
        'Libre circulation en Europe',
        'Sécurité produit garantie',
        'Conformité réglementaire européenne',
        'Protection du consommateur'
      ]
    }
  ];

  const partnerships = [
    {
      name: 'Partner Uniwell',
      description: 'Partenaire officiel Uniwell pour la distribution et le service des systèmes CIJ'
    },
    {
      name: 'INNORPI',
      description: 'Membre de l\'Institut National de Normalisation et de Propriété Intellectuelle'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-brand-cyan-50">
      {/* Hero Section */}
      <div className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-5xl font-bold mb-6">Certifications & Partenariats</h1>
          <p className="text-xl text-neutral-300 max-w-3xl">
            Nos certifications internationales et partenariats stratégiques témoignent de notre engagement 
            envers l'excellence et la qualité dans tous nos services d'impression industrielle.
          </p>
        </div>
      </div>

      {/* Certifications Grid */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Nos Certifications</h2>
        <div className="space-y-8">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="bg-brand-cyan-100 w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-8 h-8 text-brand-cyan-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-neutral-900 mb-2">{cert.title}</h3>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-sm text-neutral-500">Année: {cert.year}</span>
                        <div className="flex items-center gap-1">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm text-green-600 font-medium">{cert.status}</span>
                        </div>
                      </div>
                      <p className="text-neutral-600 mb-6">{cert.description}</p>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-neutral-900 mb-3">Avantages :</h4>
                    <ul className="space-y-2">
                      {cert.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center gap-2 text-neutral-600">
                          <CheckCircle className="w-4 h-4 text-brand-cyan-600 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="lg:w-80">
                  <div className="bg-neutral-50 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-neutral-900 mb-4">Télécharger le Certificat</h4>
                    <a 
                      href={cert.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary w-full inline-flex items-center justify-center gap-2"
                    >
                      <Download className="w-5 h-5" />
                      Télécharger PDF
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Partnerships */}
      <div className="bg-neutral-100 py-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Nos Partenariats Stratégiques</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partnerships.map((partnership, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg">
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">{partnership.name}</h3>
                <p className="text-neutral-600">{partnership.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}