import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, BookOpen, Users, Award } from 'lucide-react';
import { motion } from 'framer-motion';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishDate: string;
  image: string;
  featured?: boolean;
}

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Tous les Articles', count: 8 },
    { id: 'alimentaire', name: 'Alimentaire & Boissons', count: 3 },
    { id: 'chimie', name: 'Chimique & Pharmacie', count: 2 },
    { id: 'automobile', name: 'Automobile', count: 1 },
    { id: 'technique', name: 'Guides Techniques', count: 2 }
  ];

  const articles: Article[] = [
    {
      id: 'marquage-alimentaire-guide',
      title: 'Quel Marquage Industriel pour l\'Agroalimentaire ?',
      excerpt: 'Guide complet pour choisir la meilleure solution de marquage pour vos produits alimentaires, incluant les contraintes réglementaires et les technologies recommandées.',
      category: 'alimentaire',
      readTime: '8 min',
      publishDate: '2024-11-10',
      image: '/blog-marking-guide.jpg',
      featured: true
    },
    {
      id: 'guide-achat-cij',
      title: 'Guide d\'Achat Imprimante CIJ : Calculateur TCO',
      excerpt: 'Tout ce que vous devez savoir avant d\'investir dans une imprimante CIJ : critères de sélection, coûts d\'exploitation et calculateur de ROI inclus.',
      category: 'technique',
      readTime: '12 min',
      publishDate: '2024-11-08',
      image: '/blog-cij-guide.jpg',
      featured: true
    },
    {
      id: 'tracabilite-exportateurs',
      title: 'Traçabilité pour Exportateurs Tunisie : Conformité UE',
      excerpt: 'Comment assurer la traçabilité de vos produits exportés vers l\'Europe avec nos solutions d\'impression industrielle certifiées.',
      category: 'alimentaire',
      readTime: '10 min',
      publishDate: '2024-11-05',
      image: '/blog-traceability.jpg'
    },
    {
      id: 'cij-vs-laser-vs-apply',
      title: 'CIJ vs Laser vs Print & Apply : Choisir la Bonne Technologie',
      excerpt: 'Comparaison détaillée des trois principales technologies d\'impression industrielle pour vous aider à faire le bon choix.',
      category: 'technique',
      readTime: '15 min',
      publishDate: '2024-11-03',
      image: '/blog-technology-comparison.jpg'
    },
    {
      id: 'maintenance-cij-planning',
      title: 'Maintenance CIJ : Planning et Bonnes Pratiques',
      excerpt: 'Optimisez la durée de vie de vos imprimantes CIJ avec notre guide de maintenance préventive et calendrier d\'entretien.',
      category: 'technique',
      readTime: '7 min',
      publishDate: '2024-11-01',
      image: '/blog-maintenance.jpg'
    },
    {
      id: 'etiquetage-alimentaire-conformite',
      title: 'Étiquetage Alimentaire : Conformité UE et MENA',
      excerpt: 'Naviguer dans la réglementation d\'étiquetage alimentaire internationale et les exigences de marquage pour le marché européen.',
      category: 'alimentaire',
      readTime: '11 min',
      publishDate: '2024-10-28',
      image: '/blog-food-labeling.jpg'
    },
    {
      id: 'substrats-adhesifs-chimique',
      title: 'Substrats et Adhésifs pour Produits Chimiques',
      excerpt: 'Sélection des matériaux d\'étiquetage et marquage adaptés aux substances chimiques avec résistance aux environnements industriels.',
      category: 'chimie',
      readTime: '9 min',
      publishDate: '2024-10-25',
      image: '/blog-chemical-substrates.jpg'
    },
    {
      id: 'automobile-trajectabilite',
      title: 'Automobile : Traçabilité des Composants',
      excerpt: 'Solutions de traçabilité pour l\'industrie automobile : marquage de pièces, numérotation de séries et conformité réglementaire.',
      category: 'automobile',
      readTime: '6 min',
      publishDate: '2024-10-22',
      image: '/blog-automotive.jpg'
    }
  ];

  const featuredArticles = articles.filter(article => article.featured);
  const filteredArticles = activeCategory === 'all' 
    ? articles.filter(article => !article.featured)
    : articles.filter(article => article.category === activeCategory && !article.featured);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="flex flex-col">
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
              Conseils & Guides d'Impression Industrielle
            </h1>
            <p className="text-body-xl text-neutral-700 max-w-3xl mx-auto">
              Expertise technique, guides pratiques et veille réglementaire pour optimiser 
              vos processus d'impression et de marquage industriel.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-24">
        <div className="max-w-hero mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-display-lg font-bold text-neutral-900 mb-6">
              Articles en Vedette
            </h2>
            <p className="text-body-lg text-neutral-700 max-w-3xl mx-auto">
              Nos derniers guides techniques et analyses sectorielles pour vous accompagner 
              dans vos projets d'impression industrielle.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredArticles.map((article, index) => (
              <motion.div
                key={article.id}
                className="card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="card-media">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="card-overlay">
                    <Link 
                      to={`/fr/blog/${article.id}`}
                      className="btn btn-primary"
                    >
                      Lire l'Article
                    </Link>
                  </div>
                </div>

                <div className="card-content">
                  <div className="flex items-center gap-4 mb-4 text-sm text-neutral-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(article.publishDate)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </div>
                  </div>
                  
                  <h3 className="card-title mb-4">
                    {article.title}
                  </h3>
                  
                  <p className="card-description mb-6">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <Link 
                      to={`/fr/blog/${article.id}`}
                      className="text-brand-cyan-600 font-semibold hover:text-brand-cyan-700 transition-colors duration-base flex items-center gap-1"
                    >
                      Lire Plus <ArrowRight className="w-4 h-4" />
                    </Link>
                    <span className="bg-brand-cyan-100 text-brand-cyan-700 px-3 py-1 rounded-full text-sm font-medium">
                      {categories.find(cat => cat.id === article.category)?.name}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-neutral-50">
        <div className="max-w-hero mx-auto px-8">
          <div className="text-center mb-8">
            <h3 className="text-heading-lg font-semibold text-neutral-900 mb-4">
              Catégories d'Articles
            </h3>
            <p className="text-neutral-700">
              Explorez nos articles par secteur d'activité et type de contenu.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-3 px-6 py-3 rounded-full border-2 transition-all duration-base ${
                  activeCategory === category.id
                    ? 'bg-brand-cyan-600 text-white border-brand-cyan-600'
                    : 'bg-white text-neutral-700 border-neutral-300 hover:border-brand-cyan-600 hover:text-brand-cyan-600'
                }`}
              >
                <span>{category.name}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activeCategory === category.id
                    ? 'bg-white/20 text-white'
                    : 'bg-brand-cyan-100 text-brand-cyan-600'
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-24">
        <div className="max-w-hero mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article, index) => (
              <motion.article
                key={article.id}
                className="card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="card-media">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="card-overlay">
                    <Link 
                      to={`/fr/blog/${article.id}`}
                      className="btn btn-primary"
                    >
                      Lire
                    </Link>
                  </div>
                </div>

                <div className="card-content">
                  <div className="flex items-center gap-4 mb-4 text-sm text-neutral-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(article.publishDate)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </div>
                  </div>
                  
                  <h3 className="card-title mb-4">
                    {article.title}
                  </h3>
                  
                  <p className="card-description mb-6">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <Link 
                      to={`/fr/blog/${article.id}`}
                      className="text-brand-cyan-600 font-semibold hover:text-brand-cyan-700 transition-colors duration-base flex items-center gap-1"
                    >
                      Lire Plus <ArrowRight className="w-4 h-4" />
                    </Link>
                    <span className="bg-brand-cyan-100 text-brand-cyan-700 px-3 py-1 rounded-full text-sm font-medium">
                      {categories.find(cat => cat.id === article.category)?.name}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>


        </div>
      </section>




    </div>
  );
}