import { Award, MapPin, Users, Clock, CheckCircle, Zap, Shield, Truck, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';

export function AboutPage() {
  const companyValues = [
    {
      icon: Zap,
      title: 'Excellence Technique',
      description: 'Technologie de pointe et formation continue pour garantir les performances optimales de vos équipements.'
    },
    {
      icon: Clock,
      title: 'Réactivité Client',
      description: 'Intervention rapide dans toute la Tunisie avec un support technique disponible 24h/24 pour vos urgences.'
    },
    {
      icon: Shield,
      title: 'Qualité Certifiée',
      description: 'Produits certifiés ISO 9001 et ISO 14001, CE et conformes aux normes européennes les plus strictes.'
    },
    {
      icon: MapPin,
      title: 'Proximité Locale',
      description: 'Présence locale en Tunisie avec expertise du marché et compréhension des besoins industriels.'
    }
  ];

  const expertiseAreas = [
    {
      icon: Wrench,
      title: 'Installation Technique',
      description: 'Mise en service professionnelle avec formation complète de vos équipes aux meilleures pratiques.',
      services: ['Installation sur site', 'Configuration système', 'Formation opérateurs', 'Tests de performance']
    },
    {
      icon: Shield,
      title: 'Consulting Conformité',
      description: 'Accompagnement dans la mise en conformité avec les réglementations alimentaires et industrielles.',
      services: ['Audit conformité', 'Recommandations', 'Documentation', 'Certification']
    },
    {
      icon: Truck,
      title: 'Maintenance Préventive',
      description: 'Contrats de maintenance avec intervention rapide et pièces de rechange certifiées.',
      services: ['Maintenance préventive', 'Réparation urgente', 'Pièces détachées', 'Contrats annuel']
    },
    {
      icon: Users,
      title: 'Applications Multi-Secteurs',
      description: 'Expertise reconnue dans食品, chimie, automobile et pharmaceutique avec solutions adaptées.',
      services: ['Conseil technique', 'Étude de cas', 'Solutions sur-mesure', 'Support spécialisé']
    }
  ];

  const certifications = [
    {
      name: 'ISO 9001',
      description: 'Système de management de la qualité certifié',
      icon: '🏆'
    },
    {
      name: 'CE Marking',
      description: 'Conformité aux normes européennes',
      icon: '✅'
    },
    {
      name: 'Partner Rottweil',
      description: 'Partenaire officiel distribiteur agréé',
      icon: '🤝'
    },
    {
      name: 'INNORPI',
      description: 'Institut National de la Normalisation',
      icon: '📜'
    }
  ];

  const serviceAreas = [
    {
      region: 'Grand Tunis',
      cities: ['Tunis', 'Ariana', 'La Manouba', 'Ben Arous'],
      coverage: 'Service quotidien',
      responseTime: '< 2h'
    },
    {
      region: 'Nord',
      cities: ['Bizerte', 'Beja', 'Jendouba', 'Kef'],
      coverage: 'Service hebdomadaire',
      responseTime: '< 4h'
    },
    {
      region: 'Centre',
      cities: ['Sfax', 'Kairouan', 'Sousse', 'Monastir'],
      coverage: 'Service bi-hebdomadaire',
      responseTime: '< 6h'
    },
    {
      region: 'Sud',
      cities: ['Médenine', 'Gabès', 'Gafsa', 'Djerba'],
      coverage: 'Service mensuel + urgences',
      responseTime: '< 24h'
    }
  ];

  const references = [
    {
      name: 'Valeo',
      logo: '/references/valeo-logo.png',
      description: 'Leader mondial des équipements automobiles'
    },
    {
      name: 'Omerin',
      logo: '/references/omerin-logo.png',
      description: 'Spécialiste des solutions électriques industrielles'
    },
    {
      name: 'Misfsat Filtration',
      logo: '/references/misfsat-logo.png',
      description: 'Expert en filtration industrielle et automobile'
    },
    {
      name: 'Référence 1',
      logo: '/references/reference-1.png',
      description: 'Industrie de transformation'
    },
    {
      name: 'Référence 2',
      logo: '/references/reference-2.png',
      description: 'Secteur manufacturier'
    },
    {
      name: 'Référence 3',
      logo: '/references/reference-3.png',
      description: 'Production industrielle'
    },
    {
      name: 'Référence 4',
      logo: '/references/reference-4.png',
      description: 'Industrie alimentaire'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/images/about-hero.png)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-hero mx-auto px-8 w-full">
            <motion.div
              className="max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-display-xl font-bold text-white mb-6">
                PowerPrint
              </h1>
              <p className="text-body-xl text-white/90 mb-8">
                Votre spécialiste en impression et marquage industriel en Tunisie depuis 2009
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="/fr/contact"
                  className="btn bg-brand-cyan-600 hover:bg-brand-cyan-700 text-white flex items-center gap-2"
                >
                  Contactez-nous
                  <Users className="w-4 h-4" />
                </a>
                <a 
                  href="/fr/produits"
                  className="btn border-white text-white hover:bg-white hover:text-brand-cyan-600 flex items-center gap-2"
                >
                  Nos Solutions
                  <Award className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Page Header */}
      <section className="py-24 bg-gradient-to-br from-brand-cyan-50 to-brand-magenta-50">
        <div className="max-w-hero mx-auto px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-display-xl font-bold text-neutral-900 mb-6">
              Notre Histoire & Expertise
            </h1>
            <p className="text-body-xl text-neutral-700 max-w-3xl mx-auto">
              Plus de 15 ans d'expérience au service des industries tunisiennes, 
              avec une expertise technique reconnue et un engagement qualité constant.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24">
        <div className="max-w-hero mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-display-lg font-bold text-neutral-900 mb-6">
                Une Entreprise Tunisienne au Service de l'Industrie
              </h2>
              <div className="space-y-6">
                <p className="text-body-lg text-neutral-700">
                  Fondée en 2009 à Manouba, PowerPrint s'est rapidement imposée comme le spécialiste 
                  incontournable de l'impression et du marquage industriel en Tunisie. Notre mission : 
                  fournir des solutions d'impression certifiées aux industries les plus exigeantes.
                </p>
                <p className="text-body-lg text-neutral-700">
                  Spécialisés dans la distribution et le service des équipements Uniwell, nous accompagnons 
                  les industriels tunisiens dans l'optimisation de leurs processus de marquage et traçabilité. 
                  Notre expertise technique et notre proximité locale font la différence.
                </p>
                <p className="text-body-lg text-neutral-700">
                  Avec plus de 500 clients satisfaits et une couverture nationale complète, 
                  nous restons l'interlocuteur de référence pour tous vos projets d'impression industrielle.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-brand-cyan-600 to-brand-magenta-600 rounded-2xl p-8 text-white relative overflow-hidden">
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
                  style={{
                    backgroundImage: 'url(/images/about-company-story.png)',
                  }}
                />
                
                {/* Content Overlay */}
                <div className="relative z-10">
                  <div className="grid grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-4xl font-bold mb-2 text-black">15+</div>
                      <div className="text-sm text-black">Années d'expérience</div>
                    </div>
                    <div>
                      <div className="text-4xl font-bold mb-2 text-black">500+</div>
                      <div className="text-sm text-black">Clients satisfaits</div>
                    </div>
                    <div>
                      <div className="text-4xl font-bold mb-2 text-black">24/7</div>
                      <div className="text-sm text-black">Support technique</div>
                    </div>
                  </div>
                  <div className="mt-8 pt-8 border-t border-white/20">
                    <h3 className="text-xl font-semibold mb-4 text-black">Nos Valeurs</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2 text-black">
                        <CheckCircle className="w-4 h-4 text-black" />
                        Excellence technique
                      </li>
                      <li className="flex items-center gap-2 text-black">
                        <CheckCircle className="w-4 h-4 text-black" />
                        Service client exceptionnel
                      </li>
                      <li className="flex items-center gap-2 text-black">
                        <CheckCircle className="w-4 h-4 text-black" />
                        Innovation continue
                      </li>
                      <li className="flex items-center gap-2 text-black">
                        <CheckCircle className="w-4 h-4 text-black" />
                        Proximité et réactivité
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-hero mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-display-lg font-bold text-neutral-900 mb-6">
              Nos Domaines d'Expertise
            </h2>
            <p className="text-body-lg text-neutral-700 max-w-3xl mx-auto">
              Une approche complète et spécialisée pour répondre à tous vos besoins 
              en impression et marquage industriel, de l'installation à la maintenance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {expertiseAreas.map((area, index) => (
              <motion.div
                key={area.title}
                className="card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="card-content">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-brand-cyan-600 rounded-lg flex items-center justify-center">
                      <area.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-heading-md font-semibold text-neutral-900">
                      {area.title}
                    </h3>
                  </div>
                  
                  <p className="card-description mb-6">
                    {area.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {area.services.map((service) => (
                      <div 
                        key={service}
                        className="bg-brand-cyan-50 text-brand-cyan-700 px-3 py-2 rounded-lg text-sm font-medium text-center"
                      >
                        {service}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Coverage Map */}
      <section className="py-24">
        <div className="max-w-hero mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-display-lg font-bold text-neutral-900 mb-6">
              Couverture Nationale
            </h2>
            <p className="text-body-lg text-neutral-700 max-w-3xl mx-auto">
              Un service technique rapide et efficace dans toute la Tunisie, 
              avec des délais d'intervention adaptés à chaque région.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceAreas.map((area, index) => (
              <motion.div
                key={area.region}
                className="bg-white rounded-lg shadow-lg p-6 border border-neutral-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-center mb-4">
                  <h3 className="text-heading-sm font-semibold text-neutral-900 mb-2">
                    {area.region}
                  </h3>
                  <div className="text-brand-cyan-600 font-medium mb-1">
                    {area.responseTime}
                  </div>
                  <div className="text-sm text-neutral-500">
                    Délai d'intervention
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-medium text-neutral-700 mb-1">
                      Villes principales :
                    </div>
                    <div className="text-sm text-neutral-600">
                      {area.cities.join(', ')}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-sm font-medium text-neutral-700 mb-1">
                      Fréquence :
                    </div>
                    <div className="text-sm text-neutral-600">
                      {area.coverage}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="bg-brand-cyan-50 rounded-lg p-6 max-w-2xl mx-auto">
              <h4 className="text-heading-sm font-semibold text-brand-cyan-900 mb-2">
                Service d'Urgence 24/7
              </h4>
              <p className="text-neutral-700 mb-4">
                Pour toute urgence critique, notre équipe est disponible 24h/24, 
                7j/7 dans toute la Tunisie avec intervention sous 2h maximum.
              </p>
              <a 
                href="tel:+21694275084"
                className="btn btn-primary inline-flex items-center gap-2"
              >
                <Clock className="w-4 h-4" />
                Appeler l'Urgence
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-brand-cyan-50">
        <div className="max-w-hero mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-display-lg font-bold text-neutral-900 mb-6">
              Certifications & Partenariats
            </h2>
            <p className="text-body-lg text-neutral-700 max-w-3xl mx-auto">
              Notre engagement qualité et notre expertise reconnue par 
              les plus importantes organisations et marques du secteur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-4 text-3xl">
                  {cert.icon}
                </div>
                <h3 className="text-heading-sm font-semibold text-neutral-900 mb-2">
                  {cert.name}
                </h3>
                <p className="text-body-sm text-neutral-600">
                  {cert.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-24">
        <div className="max-w-hero mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-display-lg font-bold text-neutral-900 mb-6">
              Nos Valeurs d'Entreprise
            </h2>
            <p className="text-body-lg text-neutral-700 max-w-3xl mx-auto">
              Les principes qui guident notre quotidien et notre relation avec nos clients, 
              pour construire une partenariat durable et de confiance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {companyValues.map((value, index) => (
              <motion.div
                key={value.title}
                className="flex gap-6"
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-brand-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-heading-md font-semibold text-neutral-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-body-base text-neutral-700">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* References */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-hero mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-display-lg font-bold text-neutral-900 mb-6">
              Nos Références
            </h2>
            <p className="text-body-lg text-neutral-700 max-w-3xl mx-auto">
              Ils nous font confiance pour leurs solutions d'impression et de marquage industriel. 
              Découvrez quelques-unes de nos références clients qui témoignent de notre expertise.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {references.map((reference, index) => (
              <motion.div
                key={reference.name}
                className="group relative bg-white rounded-2xl p-6 shadow-lg border border-neutral-200 
                         hover:shadow-xl hover:shadow-brand-cyan-100 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
              >
                {/* Logo Container */}
                <div className="relative h-20 mb-4 flex items-center justify-center overflow-hidden">
                  <motion.img
                    src={reference.logo}
                    alt={`Logo ${reference.name}`}
                    className="max-h-16 max-w-full object-contain filter grayscale group-hover:grayscale-0 
                             transition-all duration-300 group-hover:scale-110"
                    initial={{ scale: 0.8, opacity: 0.6 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1 }}
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-cyan-500/10 to-transparent 
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                </div>

                {/* Company Name */}
                <div className="text-center">
                  <h3 className="text-heading-sm font-semibold text-neutral-900 mb-2 group-hover:text-brand-cyan-600 
                               transition-colors duration-300">
                    {reference.name}
                  </h3>
                  <p className="text-body-xs text-neutral-600 leading-tight">
                    {reference.description}
                  </p>
                </div>

                {/* Success Indicator */}
                <motion.div 
                  className="absolute top-3 right-3 w-3 h-3 bg-green-500 rounded-full opacity-0 
                           group-hover:opacity-100 transition-all duration-300"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-75" />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Trust Badge */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-brand-cyan-600 to-brand-magenta-600 
                          text-white px-8 py-4 rounded-2xl shadow-lg">
              <motion.div
                className="text-2xl"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                ⭐
              </motion.div>
              <div className="text-center">
                <div className="text-xl font-bold text-black">250+</div>
                <div className="text-sm text-black opacity-90">Clients Satisfaits</div>
              </div>
              <motion.div
                className="text-2xl"
                animate={{ rotate: -360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              >
                🏆
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-brand-cyan-600 to-brand-magenta-600 text-white">
        <div className="max-w-hero mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-display-lg font-bold text-black mb-6">
              Rejoignez Nos 250+ Clients Satisfaits
            </h2>
            <p className="text-body-xl text-black mb-8 max-w-3xl mx-auto">
              Découvrez comment notre expertise technique et notre service client exceptionnel 
              peuvent optimiser vos processus industriels.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/fr/contact"
                className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition-colors duration-300 shadow-lg hover:shadow-xl"
              >
                Nous Contacter
                <Users className="w-4 h-4" />
              </a>
              <a 
                href="https://wa.me/21694275084?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20vos%20solutions%20d%27impression%20industrielle."
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition-colors duration-300 shadow-lg hover:shadow-xl"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat WhatsApp
                <Users className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}