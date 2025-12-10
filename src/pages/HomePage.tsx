import { ArrowRight, Award, Users, Clock, CheckCircle, Printer, Zap, Shield, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';
import { AnimatedStat } from '../components/AnimatedStat';

export function HomePage() {
  const services = [
    {
      icon: Printer,
      title: 'Impression Industrielle',
      description: 'Solutions d\'impression CIJ et TIJ haute performance pour tous types d\'industries',
      features: ['CIJ Printers', 'TIJ Systems', 'Haute vitesse', 'Multi-lignes']
    },
    {
      icon: Zap,
      title: 'Marquage Laser',
      description: 'Marquage permanent et précis pour traçabilité et identifications critiques',
      features: ['Permanent marking', 'Haute précision', 'Étiquetage intelligent', 'Contrôle qualité']
    },
    {
      icon: Shield,
      title: 'Codage & Traçabilité',
      description: 'Solutions complètes de codage et traçabilité pour conformité réglementaire',
      features: ['Dates de péremption', 'Numéros de lot', 'QR Codes', 'Conformité UE']
    },
    {
      icon: Truck,
      title: 'Service sur Site',
      description: 'Support technique complet avec intervention rapide dans toute la Tunisie',
      features: ['Installation', 'Maintenance', 'Formation', 'Support 24/7']
    }
  ];

  const industries = [
    {
      name: 'Alimentaire & Boissons',
      description: 'Solutions de marquage conformes aux normes alimentaires et traçabilité produits',
      icon: '🍽️',
      applications: ['Emballages', 'Étiquetage', 'Dates de péremption', 'Numéros de lot']
    },
    {
      name: 'Industrie Chimique',
      description: 'Marquage chimique résistance et traçabilité pour substances dangereuses',
      icon: '⚗️',
      applications: ['Conteneurs', 'Étiquetage risque', 'Traçabilité', 'Conformité']
    },
    {
      name: 'Automobile',
      description: 'Traçabilité des composants automobiles et marquage industriel avancé',
      icon: '🚗',
      applications: ['Pièces détachées', 'Numéros VIN', 'Traçabilité', 'Qualité']
    },
    {
      name: 'Pharmaceutique',
      description: 'Solutions de marquage conformes aux normes pharmaceutiques strictes',
      icon: '💊',
      applications: ['Emballages', 'Traçabilité', 'Conformité', 'Sécurité']
    }
  ];

  const trustStats = [
    { number: '15+', label: 'Années d\'expérience', description: 'Expertise technique reconnue' },
    { number: '250+', label: 'projets réalisés', description: 'Réalisations diversifiées' },
    { number: '98%', label: 'Satisfaction client', description: 'Engagement qualité' }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[700px] flex items-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          {/* Base gradient */}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30"
          />
          
          {/* Animated floating shapes */}
          <motion.div
            className="absolute top-20 right-20 w-64 h-64 bg-brand-cyan-200/20 rounded-full blur-3xl"
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 left-20 w-96 h-96 bg-brand-magenta-200/20 rounded-full blur-3xl"
            animate={{
              y: [0, 30, 0],
              x: [0, -20, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Pattern overlay */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230099C7' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
          />
        </div>
        
        <div className="relative z-10 max-w-hero mx-auto px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 items-center">
            {/* Content */}
            <div className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-block"
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-cyan-50 text-brand-cyan-700 font-semibold text-sm mb-6 border border-brand-cyan-200">
                  <Zap className="w-4 h-4" />
                  Leader en Impression Industrielle
                </span>
              </motion.div>

              <motion.h1 
                className="text-display-2xl font-bold text-neutral-900 mb-6 text-balance"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Votre Spécialiste{' '}
                <span className="gradient-text">Impression & Marquage</span>{' '}
                Industriel à Manouba
              </motion.h1>
              
              <motion.p 
                className="text-body-xl text-neutral-700 mb-8 max-w-2xl leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Solutions d'impression industrielle certifiées pour alimentaire, chimie, automobile et pharmaceutique. 
                Plus de 15 ans d'expertise au service des industries tunisiennes.
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link 
                    to="/fr/contact"
                    className="btn btn-primary btn-lg flex items-center gap-2"
                  >
                    Demander un Devis
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link 
                    to="/fr/produits"
                    className="btn btn-secondary btn-lg flex items-center gap-2"
                  >
                    Voir le Catalogue
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </motion.div>
            </div>
            
            {/* Visual Element */}
            <div className="lg:col-span-2">
              <motion.div 
                className="relative"
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.4,
                  type: "spring",
                  stiffness: 100
                }}
              >
                <motion.div
                  animate={{
                    y: [0, -15, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <img 
                    src="/hero-logo.png" 
                    alt="PowerPrint Solutions" 
                    className="w-full max-w-sm mx-auto drop-shadow-2xl"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan-600/10 to-brand-magenta-600/10 rounded-2xl blur-xl" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-gradient-to-b from-neutral-50 to-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-cyan-300 to-transparent" />
        
        <div className="max-w-hero mx-auto px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.span 
              className="inline-block px-4 py-2 rounded-full bg-brand-cyan-50 text-brand-cyan-700 font-semibold text-sm mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Services Premium
            </motion.span>
            <h2 className="text-display-lg font-bold text-neutral-900 mb-6">
              Nos Solutions d'Excellence
            </h2>
            <p className="text-body-lg text-neutral-700 max-w-3xl mx-auto">
              Une gamme complète de solutions d'impression industrielle adaptées aux besoins spécifiques 
              de chaque secteur d'activité en Tunisie.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className="card group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  ease: [0.4, 0, 0.2, 1]
                }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -12,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="card-media">
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-brand-cyan-100 to-brand-magenta-100 flex items-center justify-center"
                    whileHover={{ 
                      background: "linear-gradient(135deg, rgba(0, 153, 199, 0.2), rgba(196, 30, 116, 0.2))"
                    }}
                  >
                    <motion.div
                      whileHover={{ 
                        scale: 1.2,
                        rotate: 5
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <service.icon className="w-16 h-16 text-brand-cyan-600 group-hover:text-brand-cyan-700 transition-colors" />
                    </motion.div>
                  </motion.div>
                </div>
                
                <div className="card-content">
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-description mb-4">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <motion.div 
                        key={feature} 
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + idx * 0.05 }}
                      >
                        <CheckCircle className="w-4 h-4 text-semantic-success-600 flex-shrink-0" />
                        <span className="text-sm text-neutral-600">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                  
                  <Link 
                    to={`/fr/produits`}
                    className="text-brand-cyan-600 font-semibold hover:text-brand-cyan-700 transition-colors duration-base flex items-center gap-1 group/link"
                  >
                    Découvrir 
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Sectors */}
      <section className="py-24 relative overflow-hidden">
        {/* Enhanced gradient background for glassmorphism */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 via-purple-100 to-pink-100" />
        
        {/* Animated gradient orbs for depth */}
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-cyan-400/40 to-blue-500/40 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-400/40 to-pink-500/40 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, 40, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%230099C7' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`
            }}
          />
        </div>

        <div className="max-w-hero mx-auto px-8 relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.span 
              className="inline-block px-4 py-2 rounded-full bg-brand-magenta-50 text-brand-magenta-700 font-semibold text-sm mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Industries Desservies
            </motion.span>
            <h2 className="text-display-lg font-bold text-neutral-900 mb-6">
              Secteurs d'Application
            </h2>
            <p className="text-body-lg text-neutral-700 max-w-3xl mx-auto">
              Expertise technique reconnue dans les secteurs les plus exigeants avec des solutions 
              adaptées aux normes et réglementations spécifiques.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.name}
                className="card-glass border-2 border-white/50 hover:border-brand-cyan-300 p-8 rounded-2xl group"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.02,
                  y: -8,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <motion.div 
                    className="text-5xl"
                    whileHover={{ 
                      scale: 1.3,
                      rotate: [0, -10, 10, -10, 0]
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {industry.icon}
                  </motion.div>
                  <h3 className="text-heading-md font-semibold text-neutral-900 group-hover:text-brand-cyan-600 transition-colors">
                    {industry.name}
                  </h3>
                </div>
                
                <p className="card-description mb-6 text-neutral-700">
                  {industry.description}
                </p>
                
                <div className="grid grid-cols-2 gap-3">
                  {industry.applications.map((app, idx) => (
                    <motion.div 
                      key={app}
                      className="bg-gradient-to-br from-brand-cyan-50 to-brand-cyan-100 text-brand-cyan-700 px-3 py-2 rounded-lg text-sm font-medium text-center hover:from-brand-cyan-100 hover:to-brand-cyan-200 transition-all cursor-default"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + idx * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {app}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-24 bg-gradient-to-br from-brand-cyan-50 via-white to-brand-magenta-50/30 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-30">
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-brand-cyan-200 to-transparent rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="max-w-hero mx-auto px-8 relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.span 
              className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-brand-cyan-50 to-brand-magenta-50 text-brand-cyan-700 font-semibold text-sm mb-4 border border-brand-cyan-200"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Votre Partenaire de Confiance
            </motion.span>
            <h2 className="text-display-lg font-bold text-neutral-900 mb-6">
              Pourquoi Choisir PowerPrint ?
            </h2>
            <p className="text-body-lg text-neutral-700 max-w-3xl mx-auto">
              Notre expertise technique, notre couverture nationale et notre engagement qualité 
              font de nous le partenaire de confiance des industriels tunisiens.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <AnimatedStat 
              endValue={15}
              suffix="+"
              label="Années d'expérience"
              description="Expertise technique reconnue"
              delay={0}
            />
            <AnimatedStat 
              endValue={250}
              suffix="+"
              label="projets réalisés"
              description="Réseau de confiance établi"
              delay={0.1}
            />
            <AnimatedStat 
              endValue={98}
              suffix="%"
              label="Satisfaction client"
              description="Engagement qualité"
              delay={0.2}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="text-center group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              <motion.div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl transition-shadow relative overflow-hidden"
                whileHover={{ 
                  rotate: [0, -10, 10, 0],
                  scale: 1.1
                }}
                transition={{ duration: 0.5 }}
                style={{
                  background: 'linear-gradient(135deg, #C41E74 0%, #9C1759 100%)'
                }}
              >
                <Award className="w-10 h-10 text-white relative z-10" strokeWidth={2} />
              </motion.div>
              <h3 className="text-heading-sm font-semibold text-neutral-900 mb-2">
                Certifications ISO
              </h3>
              <p className="text-body-base text-neutral-600">
                Produits certifiés ISO 9001 et ISO 14001, CE et conformes aux normes européennes
              </p>
            </motion.div>

            <motion.div
              className="text-center group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              <motion.div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl transition-shadow relative overflow-hidden"
                whileHover={{ 
                  rotate: [0, -10, 10, 0],
                  scale: 1.1
                }}
                transition={{ duration: 0.5 }}
                style={{
                  background: 'linear-gradient(135deg, #C41E74 0%, #9C1759 100%)'
                }}
              >
                <Users className="w-10 h-10 text-white relative z-10" strokeWidth={2} />
              </motion.div>
              <h3 className="text-heading-sm font-semibold text-neutral-900 mb-2">
                Équipe Experte
              </h3>
              <p className="text-body-base text-neutral-600">
                Techniciens spécialisés avec formation continue et expertise sectorielle
              </p>
            </motion.div>

            <motion.div
              className="text-center group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              <motion.div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl transition-shadow relative overflow-hidden"
                whileHover={{ 
                  rotate: [0, -10, 10, 0],
                  scale: 1.1
                }}
                transition={{ duration: 0.5 }}
                style={{
                  background: 'linear-gradient(135deg, #C41E74 0%, #9C1759 100%)'
                }}
              >
                <Clock className="w-10 h-10 text-white relative z-10" strokeWidth={2} />
              </motion.div>
              <h3 className="text-heading-sm font-semibold text-neutral-900 mb-2">
                Service & Support:
              </h3>
              <p className="text-body-base text-neutral-600">
                Interventions sur site sous 48h
                <br />
                Garantie pièces et maintenance
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-10 left-10 w-64 h-64 bg-brand-cyan-600/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.5, 1],
              x: [0, 50, 0],
              y: [0, -30, 0]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-10 right-10 w-96 h-96 bg-brand-magenta-600/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              x: [0, -30, 0],
              y: [0, 40, 0]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="max-w-hero mx-auto px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-block mb-6"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5,
                type: "spring",
                stiffness: 200
              }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-brand-cyan-500 to-brand-magenta-500 rounded-2xl flex items-center justify-center mx-auto rotate-12 shadow-2xl">
                <Zap className="w-8 h-8 text-white" />
              </div>
            </motion.div>

            <h2 className="text-display-lg font-bold mb-6">
              Prêt à Optimiser votre Production ?
            </h2>
            <p className="text-body-xl text-neutral-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              Contactez nos experts pour une consultation gratuite et découvrez comment nos solutions 
              d'impression industrielle peuvent améliorer votre efficacité et votre conformité.
            </p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  to="/fr/contact"
                  className="btn btn-primary btn-lg flex items-center gap-2 shimmer"
                >
                  Demander un Devis Gratuit
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a 
                  href="https://wa.me/21671234567?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20vos%20solutions%20d%27impression%20industrielle."
                  className="btn btn-secondary btn-lg flex items-center gap-2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contact WhatsApp
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}