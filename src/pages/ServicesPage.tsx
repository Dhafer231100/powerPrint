import React from 'react';
import { Link } from 'react-router-dom';
import { Settings, Wrench, Award, Clock, Phone, Mail, MessageCircle } from 'lucide-react';

export function ServicesPage() {
  const services = [
    {
      icon: Settings,
      title: 'Installation & Configuration',
      description: 'Installation professionnelle de vos systèmes d\'impression avec configuration optimisée selon vos besoins spécifiques.'
    },
    {
      icon: Wrench,
      title: 'Maintenance Préventive & Corrective',
      description: 'Services de maintenance réguliers pour garantir la performance optimale de vos équipements d\'impression.'
    },
    {
      icon: Award,
      title: 'Formation & Support Technique',
      description: 'Formation complète de vos équipes et support technique 24/7 pour résoudre tous vos défis d\'impression.'
    },
    {
      icon: Clock,
      title: 'Service d\'Urgence',
      description: 'Intervention rapide en cas de panne critique pour minimiser l\'arrêt de production.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-brand-cyan-50">
      {/* Hero Section */}
      <div className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-5xl font-bold mb-6">Nos Services</h1>
          <p className="text-xl text-neutral-300 max-w-3xl">
            Des services complets pour accompagner tous vos projets d'impression industrielle, 
            de l'installation au support technique 24/7.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="bg-brand-cyan-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 text-brand-cyan-600" />
                </div>
                <h3 className="text-2xl font-semibold text-neutral-900 mb-4">{service.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-brand-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Besoin d'un Service Personnalisé ?</h2>
          <p className="text-xl text-brand-cyan-100 mb-8">
            Nos experts sont à votre disposition pour étudier vos besoins spécifiques et vous proposer la solution la plus adaptée.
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
              href="mailto:contact@powerprint.tn"
              className="btn bg-brand-cyan-700 text-white hover:bg-brand-cyan-800 inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              contact@powerprint.tn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}