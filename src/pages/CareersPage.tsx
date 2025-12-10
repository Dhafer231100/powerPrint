import React from 'react';
import { Users, MapPin, Clock, Mail, Phone, Briefcase } from 'lucide-react';

export function CareersPage() {
  const jobPositions = [
    {
      title: 'Technicien en Imprimerie Industrielle',
      type: 'Temps plein',
      location: 'Manouba, Tunisie',
      experience: '2-5 ans',
      description: 'Nous recherchons un technicien expérimenté pour l\'installation et la maintenance de systèmes d\'impression industrielle.'
    },
    {
      title: 'Ingénieur Applications',
      type: 'Temps plein',
      location: 'Tunis, Tunisie',
      experience: '3-7 ans',
      description: 'Poste pour un ingénieur capable de développer des solutions d\'impression sur mesure pour nos clients industriels.'
    },
    {
      title: 'Commercial B2B',
      type: 'Temps plein',
      location: 'Grand Tunis',
      experience: '2-4 ans',
      description: 'Commercial dynamique pour développer notre portefeuille client dans le secteur industriel.'
    }
  ];

  const benefits = [
    'Formation continue aux dernières technologies',
    'Package salarial attractif + primes',
    'Assurance santé et familiale',
    'Véhicule de fonction pour les postes itinérants',
    'Évolution de carrière rapide',
    'Environnement de travail stimulant'
  ];

  const companyCulture = [
    {
      icon: Users,
      title: 'Équipe Collaborative',
      description: 'Travail en équipe avec des experts passionnés par l\'innovation industrielle.'
    },
    {
      icon: Briefcase,
      title: 'Innovation Continue',
      description: 'Participation à des projets d\'innovation et adoption des dernières technologies.'
    },
    {
      icon: MapPin,
      title: 'Présence Nationale',
      description: 'Opportunités dans toute la Tunisie avec nos différents bureaux et interventions.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-brand-cyan-50">
      {/* Hero Section */}
      <div className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-5xl font-bold mb-6">Rejoignez Notre Équipe</h1>
          <p className="text-xl text-neutral-300 max-w-3xl">
            Rejoignez PowerPrint et contribuez au développement de solutions d'impression industrielle 
            de pointe au service de l'industrie tunisienne.
          </p>
        </div>
      </div>

      {/* Open Positions */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Postes Disponibles</h2>
        <div className="space-y-6">
          {jobPositions.map((job, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-neutral-900 mb-3">{job.title}</h3>
                  <p className="text-neutral-600 mb-4">{job.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-1 text-neutral-500">
                      <Clock className="w-4 h-4" />
                      {job.type}
                    </div>
                    <div className="flex items-center gap-1 text-neutral-500">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-1 text-neutral-500">
                      <Briefcase className="w-4 h-4" />
                      {job.experience}
                    </div>
                  </div>
                </div>
                <div className="lg:w-48">
                  <button className="btn btn-primary w-full">
                    Postuler Maintenant
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Company Culture */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Notre Culture d'Entreprise</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {companyCulture.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-brand-cyan-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-brand-cyan-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">{item.title}</h3>
                  <p className="text-neutral-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-neutral-100 py-16">
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Nos Avantages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-2 h-2 bg-brand-cyan-600 rounded-full flex-shrink-0"></div>
                <span className="text-neutral-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Apply CTA */}
      <div className="bg-brand-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Prêt à Rejoindre l'Équipe ?</h2>
          <p className="text-xl text-brand-cyan-100 mb-8">
            Envoyez-nous votre candidature et rejoignez une entreprise en croissance constante 
            dans le secteur de l'impression industrielle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:rh@powerprint.tn"
              className="btn bg-white text-brand-cyan-600 hover:bg-neutral-100 inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              rh@powerprint.tn
            </a>
            <a 
              href="tel:+21694275084"
              className="btn bg-brand-cyan-700 text-white hover:bg-brand-cyan-800 inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              +216 94 275 084
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}