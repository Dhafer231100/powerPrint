import React from 'react';
import { Users, Video, BookOpen, Award, Clock, CheckCircle, Phone, Calendar } from 'lucide-react';

export function FormationPage() {
  const formationTypes = [
    {
      icon: Users,
      title: 'Formation sur Site',
      description: 'Formation personnalisée directement dans vos locaux avec vos équipements.',
      duration: '1 à 3 jours',
      participants: '2-8 personnes',
      price: 'À partir de 800 TND',
      features: [
        'Formation sur vos équipements réels',
        'Adaptation à votre environnement',
        'Exercices pratiques concrets',
        'Documentation personnalisée',
        'Suivi post-formation inclus'
      ]
    },
    {
      icon: Video,
      title: 'Formation en Ligne',
      description: 'Formation interactive via plateforme web avec formateurs experts.',
      duration: '2-4h par module',
      participants: 'Illimitées',
      price: 'À partir de 200 TND',
      features: [
        'Accès 24h/24 à la plateforme',
        'Formateurs experts disponibles',
        'Quiz et évaluations',
        'Certificat de formation',
        'Reprise de cours illimitée'
      ]
    },
    {
      icon: BookOpen,
      title: 'Formation Mixte',
      description: 'Combinaison formation en ligne + session pratique sur site.',
      duration: '1 jour + 3h en ligne',
      participants: '2-8 personnes',
      price: 'À partir de 600 TND',
      features: [
        'Bases acquises en ligne',
        'Pratique approfondie sur site',
        'Optimisation du temps',
        'Formation complète garantie',
        'Flexibilité maximale'
      ]
    }
  ];

  const formationModules = [
    {
      category: 'Formation Débutant',
      modules: [
        {
          name: 'Prise en Main de Base',
          duration: '4h',
          description: 'Principes fondamentaux et première utilisation'
        },
        {
          name: 'Maintenance Quotidienne',
          duration: '2h',
          description: 'Routine de maintenance et prévention des pannes'
        },
        {
          name: 'Dépannage de Base',
          duration: '3h',
          description: 'Identification et résolution des problèmes courants'
        }
      ]
    },
    {
      category: 'Formation Avancée',
      modules: [
        {
          name: 'Optimisation Qualité',
          duration: '4h',
          description: 'Paramétrage avancé pour qualité optimale'
        },
        {
          name: 'Intégration Production',
          duration: '3h',
          description: 'Intégration en ligne de production'
        },
        {
          name: 'Maintenance Préventive',
          duration: '4h',
          description: 'Programme complet de maintenance préventive'
        }
      ]
    },
    {
      category: 'Formations Spécialisées',
      modules: [
        {
          name: 'Technologies CIJ',
          duration: '6h',
          description: 'Spécialisation systèmes CIJ Uniwell'
        },
        {
          name: 'Systèmes Laser',
          duration: '6h',
          description: 'Technologies laser CO2, Fiber et UV'
        },
        {
          name: 'Formation Formateurs',
          duration: '8h',
          description: 'Formation de formateurs internes'
        }
      ]
    }
  ];

  const benefits = [
    {
      icon: Award,
      title: 'Certification Officielle',
      description: 'Certificat de formation reconnu par PowerPrint'
    },
    {
      icon: CheckCircle,
      title: 'Support Continu',
      description: 'Assistance post-formation pendant 3 mois'
    },
    {
      icon: Clock,
      title: 'Formation Personnalisée',
      description: 'Adaptation à vos besoins spécifiques'
    }
  ];

  const testimonials = [
    {
      name: 'Ahmed Ben Ali',
      company: 'La Boulangerie Moderne',
      text: 'Formation excellente ! Nos opérateurs maîtrisent maintenant parfaitement nos équipements CIJ.',
      rating: 5
    },
    {
      name: 'Sarah Trabelsi',
      company: 'Industrie Agroalimentaire',
      text: 'Formation très professionnelle et adaptée à notre environnement de production.',
      rating: 5
    },
    {
      name: 'Mohamed Chaabane',
      company: 'Pharma Plus',
      text: 'Formation en ligne très pratique,可以根据自己的节奏学习.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-brand-cyan-50">
      {/* Hero Section */}
      <div className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-5xl font-bold mb-6">Formation</h1>
          <p className="text-xl text-neutral-300 max-w-3xl">
            Développez l'expertise de vos équipes avec nos programmes de formation professionnelle 
            adaptés à tous les niveaux et toutes les technologies.
          </p>
        </div>
      </div>

      {/* Formation Types */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Types de Formation</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {formationTypes.map((type, index) => {
            const IconComponent = type.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg">
                <div className="bg-brand-cyan-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 text-brand-cyan-600" />
                </div>
                <h3 className="text-2xl font-semibold text-neutral-900 mb-4">{type.title}</h3>
                <p className="text-neutral-600 mb-6">{type.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                  <div>
                    <div className="text-neutral-500">Durée</div>
                    <div className="font-semibold text-neutral-900">{type.duration}</div>
                  </div>
                  <div>
                    <div className="text-neutral-500">Participants</div>
                    <div className="font-semibold text-neutral-900">{type.participants}</div>
                  </div>
                </div>
                
                <div className="text-lg font-semibold text-brand-cyan-600 mb-6">{type.price}</div>
                
                <ul className="space-y-2">
                  {type.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-neutral-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-brand-cyan-600 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Formation Modules */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Modules de Formation</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {formationModules.map((category, index) => (
              <div key={index}>
                <h3 className="text-2xl font-semibold text-neutral-900 mb-6">{category.category}</h3>
                <div className="space-y-4">
                  {category.modules.map((module, moduleIndex) => (
                    <div key={moduleIndex} className="bg-neutral-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-neutral-900">{module.name}</h4>
                        <span className="text-sm text-brand-cyan-600 font-medium">{module.duration}</span>
                      </div>
                      <p className="text-neutral-600 text-sm">{module.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-neutral-100 py-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Avantages de Notre Formation</h2>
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

      {/* Testimonials */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Témoignages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-neutral-50 rounded-xl p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, starIndex) => (
                    <span key={starIndex} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-neutral-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-neutral-900">{testimonial.name}</div>
                  <div className="text-neutral-600 text-sm">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-brand-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Planifiez Votre Formation</h2>
          <p className="text-xl text-brand-cyan-100 mb-8">
            Contactez-nous pour organiser la formation qui correspond le mieux à vos besoins 
            et aux compétences de vos équipes.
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
              href="#"
              className="btn bg-brand-cyan-700 text-white hover:bg-brand-cyan-800 inline-flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Réserver un Créneau
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}