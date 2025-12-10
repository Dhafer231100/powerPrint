import React from 'react';
import { Wrench, Calendar, Settings, CheckCircle, Phone, Clock } from 'lucide-react';

export function MaintenancePage() {
  const maintenanceTypes = [
    {
      icon: Calendar,
      title: 'Maintenance Préventive',
      description: 'Programmez vos maintenances pour éviter les pannes et optimiser la durée de vie de vos équipements.',
      frequency: 'Hebdomadaire, mensuel, trimestriel',
      benefits: [
        'Réduction des pannes imprévues',
        'Optimisation des performances',
        'Extension de la durée de vie',
        'Économies sur les réparations',
        'Planning d\'arrêt optimisé'
      ]
    },
    {
      icon: Settings,
      title: 'Maintenance Corrective',
      description: 'Intervention rapide en cas de panne pour remettre vos équipements en état de fonctionnement.',
      frequency: 'À la demande',
      benefits: [
        'Diagnostic précis du problème',
        'Pièces de rechange d\'origine',
        'Intervention par techniciens qualifiés',
        'Garantie sur les réparations',
        'Formation du personnel à la demande'
      ]
    },
    {
      icon: Wrench,
      title: 'Maintenance Préventive Personnalisée',
      description: 'Programme de maintenance adapté à votre utilisation et environnement de production.',
      frequency: 'Sur mesure',
      benefits: [
        'Analyse de votre environnement',
        'Plan de maintenance personnalisé',
        'Suivi des interventions',
        'Rapports d\'activité détaillés',
        'Optimisation des coûts'
      ]
    }
  ];

  const maintenanceProcess = [
    'Diagnostic initial de vos équipements',
    'Établissement du plan de maintenance',
    'Planification des interventions',
    'Exécution des opérations préventives',
    'Rapport détaillé de maintenance',
    'Suivi et optimisation continue'
  ];

  const benefits = [
    {
      icon: CheckCircle,
      title: 'Disponibilité Maximale',
      description: 'Réduction des arrêts non planifiés de 85%'
    },
    {
      icon: Settings,
      title: 'Performance Optimisée',
      description: 'Amélioration de la qualité d\'impression'
    },
    {
      icon: Clock,
      title: 'Coûts Prévisibles',
      description: 'Budget maîtrisé sans surprise'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-brand-cyan-50">
      {/* Hero Section */}
      <div className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-5xl font-bold mb-6">Maintenance</h1>
          <p className="text-xl text-neutral-300 max-w-3xl">
            Préservez les performances et la durée de vie de vos équipements d'impression 
            avec nos programmes de maintenance préventive et corrective.
          </p>
        </div>
      </div>

      {/* Maintenance Types */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Types de Maintenance</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {maintenanceTypes.map((type, index) => {
            const IconComponent = type.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg">
                <div className="bg-brand-cyan-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 text-brand-cyan-600" />
                </div>
                <h3 className="text-2xl font-semibold text-neutral-900 mb-4">{type.title}</h3>
                <p className="text-neutral-600 mb-4">{type.description}</p>
                <div className="text-sm text-brand-cyan-600 font-medium mb-6">{type.frequency}</div>
                <h4 className="text-lg font-semibold text-neutral-900 mb-3">Avantages :</h4>
                <ul className="space-y-2">
                  {type.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center gap-2 text-neutral-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-brand-cyan-600 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Pourquoi Choisir Notre Maintenance ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-brand-cyan-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-brand-cyan-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">{benefit.title}</h3>
                  <p className="text-neutral-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Process */}
      <div className="bg-neutral-100 py-16">
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Notre Processus de Maintenance</h2>
          <div className="space-y-4">
            {maintenanceProcess.map((step, index) => (
              <div key={index} className="flex items-center gap-4 bg-white p-4 rounded-lg shadow">
                <div className="w-8 h-8 bg-brand-cyan-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                <span className="text-neutral-700">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-brand-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Planifiez Votre Maintenance</h2>
          <p className="text-xl text-brand-cyan-100 mb-8">
            Contactez-nous pour établir votre programme de maintenance personnalisé 
            et garantir la performance optimale de vos équipements.
          </p>
          <a 
            href="tel:+21694275084"
            className="btn bg-white text-brand-cyan-600 hover:bg-neutral-100 inline-flex items-center justify-center gap-2"
          >
            <Phone className="w-5 h-5" />
            +216 94 275 084
          </a>
        </div>
      </div>
    </div>
  );
}