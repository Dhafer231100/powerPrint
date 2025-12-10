import React from 'react';
import { Phone, MessageCircle, Clock, Mail, MapPin, HeadphonesIcon } from 'lucide-react';

export function SupportPage() {
  const supportOptions = [
    {
      icon: Phone,
      title: 'Support Téléphonique',
      description: 'Assistance technique immédiate par téléphone',
      contact: '+216 94 275 084',
      schedule: 'Lun-Ven: 8h-17h'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Business',
      description: 'Support direct et rapide via WhatsApp',
      contact: 'Message WhatsApp',
      schedule: '7j/7: 8h-20h'
    },
    {
      icon: Mail,
      title: 'Support Email',
      description: 'Assistance détaillée par email',
      contact: 'support@powerprint.tn',
      schedule: 'Réponse sous 4h'
    },
    {
      icon: HeadphonesIcon,
      title: 'Intervention Sur Site',
      description: 'Support technique sur site pour pannes critiques',
      contact: 'Selon disponibilités',
      schedule: '24-48h'
    }
  ];

  const supportAreas = [
    {
      category: 'Support Technique',
      items: [
        'Installation et configuration des équipements',
        'Résolution de pannes et problèmes techniques',
        'Optimisation des paramètres d\'impression',
        'Diagnostic à distance',
        'Mise à jour de firmware et logiciels'
      ]
    },
    {
      category: 'Assistance Commerciale',
      items: [
        'Choix des consommables adaptés',
        'Études de faisabilité technique',
        'Devis et propositions commerciales',
        'Garanties et contrats de service',
        'Formation et accompagnement'
      ]
    }
  ];

  const emergencySteps = [
    'Appelez immédiatement notre hotline d\'urgence',
    'Décrivez précisément le problème rencontré',
    'Fournissez les informations de votre équipement',
    'Suivez les instructions de diagnostic initial',
    'Planification de l\'intervention si nécessaire'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-brand-cyan-50">
      {/* Hero Section */}
      <div className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-5xl font-bold mb-6">Support Technique</h1>
          <p className="text-xl text-neutral-300 max-w-3xl">
            Notre équipe d'experts est disponible pour vous accompagner et résoudre 
            tous vos défis techniques. Support 24/7 disponible pour les urgences.
          </p>
        </div>
      </div>

      {/* Contact Options */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Nos Moyens de Support</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {supportOptions.map((option, index) => {
            const IconComponent = option.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <div className="bg-brand-cyan-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-8 h-8 text-brand-cyan-600" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">{option.title}</h3>
                <p className="text-neutral-600 mb-4 text-sm">{option.description}</p>
                <div className="text-brand-cyan-600 font-semibold mb-2">{option.contact}</div>
                <div className="text-xs text-neutral-500">{option.schedule}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Support Areas */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Domaines de Support</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {supportAreas.map((area, index) => (
              <div key={index}>
                <h3 className="text-2xl font-semibold text-neutral-900 mb-6">{area.category}</h3>
                <ul className="space-y-3">
                  {area.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-brand-cyan-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-neutral-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency Support */}
      <div className="bg-red-50 py-16">
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Support d'Urgence</h2>
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-xl font-semibold text-neutral-900 mb-6">En cas de panne critique :</h3>
            <div className="space-y-4">
              {emergencySteps.map((step, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <span className="text-neutral-700">{step}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <a 
                href="tel:+21694275084"
                className="btn bg-red-500 text-white hover:bg-red-600 inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Hotline d'Urgence: +216 94 275 084
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Service Areas */}
      <div className="bg-neutral-100 py-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Zones d'Intervention</h2>
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="flex items-start gap-4 mb-6">
              <MapPin className="w-6 h-6 text-brand-cyan-600 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">Intervention sur toute la Tunisie</h3>
                <p className="text-neutral-600">
                  Nos techniciens interviennent rapidement sur l'ensemble du territoire tunisien 
                  avec nos bureaux de Manouba et nos partenariats régionaux.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm text-neutral-600">
              <div>Grand Tunis</div>
              <div>Sfax</div>
              <div>Sousse</div>
              <div>Nabeul</div>
              <div>Gabès</div>
              <div>Manouba</div>
              <div>Kairouan</div>
              <div>Gafsa</div>
              <div>Bizerte</div>
              <div>Médenine</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}