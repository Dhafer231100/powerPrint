import { useParams } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, Share2, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ArticlePage() {
  const { articleId } = useParams();

  // Sample article content based on article ID
  const articleContent: Record<string, any> = {
    'cij-vs-laser-vs-apply': {
      title: 'CIJ vs Laser vs Print & Apply : Choisir la Bonne Technologie',
      category: 'Guides Techniques',
      readTime: '15 min',
      publishDate: '2024-11-03',
      heroContent: 'Comparison des technologies d\'impression industrielle',
      content: `
        <div class="prose max-w-none">
          <h2>Introduction</h2>
          <p>Le choix de la technologie d'impression industrielle est une décision stratégique qui impacte directement votre productivité, vos coûts d'exploitation et votre conformité réglementaire. Dans ce guide, nous analysons les trois principales technologies d'impression industrielle pour vous aider à faire le meilleur choix.</p>

          <h2>Technologie CIJ (Continuous Inkjet)</h2>
          <p>La technologie CIJ (Continuous Inkjet) utilise un jet d'encre continu pour créer des caractères de haute qualité sur une grande variété de substrats.</p>
          
          <h3>Avantages :</h3>
          <ul>
            <li>Vitesse d'impression élevée (jusqu'à 500 m/min)</li>
            <li>Compatible avec tous types d'encres</li>
            <li>Coût d'exploitation faible</li>
            <li>Maintenance simple</li>
          </ul>

          <h3>Inconvénients :</h3>
          <ul>
            <li>Consommation d'encre et de solvant</li>
            <li>Marquage non-permanent sur certains matériaux</li>
            <li>Nécessite un entretien régulier</li>
          </ul>

          <h2>Technologie Laser</h2>
          <p>Le marquage laser utilise un faisceau lumineux concentrer pour créer un marquage permanent par ablation, carbonisation ou altération de surface.</p>
          
          <h3>Avantages :</h3>
          <ul>
            <li>Marquage permanent et indélébile</li>
            <li>Aucune consommation de consommables</li>
            <li>Haute précision de marquage</li>
            <li>Maintenance minimale</li>
          </ul>

          <h3>Inconvénients :</h3>
          <ul>
            <li>Coût d'investissement initial élevé</li>
            <li>Limitations sur certains matériaux</li>
            <li>Vitesse d'impression inférieure</li>
          </ul>

          <h2>Comparaison des Coûts</h2>
          <p>Le coût total de possession (TCO) sur 5 ans révèle que la technologie CIJ reste la plus économique pour la plupart des applications industrielles, tandis que le laser devient rentable pour les volumes élevés et les applications nécessitant un marquage permanent.</p>

          <h2>Recommandations par Secteur</h2>
          <ul>
            <li><strong>Alimentaire :</strong> CIJ pour la majorité des applications</li>
            <li><strong>Pharmaceutique :</strong> Laser pour la traçabilité réglementaire</li>
            <li><strong>Automobile :</strong> Laser pour les composants critiques</li>
            <li><strong>Cosmétiques :</strong> CIJ pour la flexibilité</li>
          </ul>

          <h2>Conclusion</h2>
          <p>Le choix de la technologie dépend de vos besoins spécifiques, de votre budget et de vos exigences de production. Contactez nos experts pour une évaluation personnalisée de votre projet.</p>
        </div>
      `,
      relatedArticles: [
        { id: 'guide-achat-cij', title: 'Guide d\'Achat Imprimante CIJ : Calculateur TCO' },
        { id: 'maintenance-cij-planning', title: 'Maintenance CIJ : Planning et Bonnes Pratiques' }
      ]
    },
    'guide-achat-cij': {
      title: 'Guide d\'Achat Imprimante CIJ : Calculateur TCO',
      category: 'Guides Techniques',
      readTime: '12 min',
      publishDate: '2024-11-08',
      heroContent: 'Guide complet pour l\'achat d\'imprimantes CIJ',
      content: `
        <div class="prose max-w-none">
          <h2>Pourquoi Choisir une Imprimante CIJ ?</h2>
          <p>Les imprimantes CIJ (Continuous Inkjet) représentent la solution d'impression industrielle la plus polyvalente et économique du marché. Elles offrent une combinaison unique de performances, flexibilité et coût d'exploitation optimisé.</p>

          <h2>Critères de Sélection Essentiels</h2>
          
          <h3>1. Vitesse d'Impression</h3>
          <p>Déterminez vos besoins de production :</p>
          <ul>
            <li>Lignes simples : jusqu'à 500 m/min</li>
            <li>Multi-lignes : 100-300 m/min selon le nombre de lignes</li>
            <li>Résolution : 70μ pour détails fins, 40μ pour haute précision</li>
          </ul>

          <h3>2. Interface et Ergonomie</h3>
          <p>L'interface utilisateur est cruciale pour la productivité :</p>
          <ul>
            <li>Écran tactile couleur 10.1" minimum</li>
            <li>Interface Android intuitive</li>
            <li>Support multi-langues complet</li>
            <li>Éditeur graphique intégré</li>
          </ul>

          <h3>3. Connectivité</h3>
          <p>Vérifiez les options de connectivité :</p>
          <ul>
            <li>Ethernet 10/100MB</li>
            <li>USB plug-and-play</li>
            <li>RS232/485 pour équipements legacy</li>
            <li>Solutions cloud en option</li>
          </ul>

          <h2>Calculateur TCO Simplifié</h2>
          <p>Pour calculer votre retour sur investissement, considérez ces éléments :</p>
          
          <h3>Coûts d'Investissement</h3>
          <ul>
            <li>Prix d'achat de l'équipement</li>
            <li>Installation et mise en service</li>
            <li>Formation des opérateurs</li>
          </ul>

          <h3>Coûts d'Exploitation Annuels</h3>
          <ul>
            <li>Consommation d'encre : 0.5-2L/100h selon application</li>
            <li>Consommation de solvant : 0.2-1L/100h</li>
            <li>Maintenance préventive : 200-500€/an</li>
            <li>Consommation électrique : 150-300€/an</li>
          </ul>

          <h2>ROI Type par Secteur</h2>
          <p>Voici les temps de retour observés :</p>
          <ul>
            <li><strong>Alimentaire :</strong> 8-12 mois</li>
            <li><strong>Cosmétiques :</strong> 6-10 mois</li>
            <li><strong>Chimique :</strong> 12-18 mois</li>
            <li><strong>Pharmaceutique :</strong> 18-24 mois</li>
          </ul>

          <h2>Questions à Poser au Fournisseur</h2>
          <ol>
            <li>Quelle est la disponibilité des pièces détachées ?</li>
            <li>Quel est le niveau de support technique proposé ?</li>
            <li>Quelles sont les options de garantie et extension ?</li>
            <li>Le fournisseur propose-t-il des formations ?</li>
          </ol>

          <h2>Conclusion</h2>
          <p>L'investissement dans une imprimante CIJ doit être évalué sur la base d'un calcul TCO complet et adapté à votre secteur d'activité. Nos experts sont à votre disposition pour analyser vos besoins spécifiques.</p>
        </div>
      `,
      relatedArticles: [
        { id: 'cij-vs-laser-vs-apply', title: 'CIJ vs Laser vs Print & Apply : Choisir la Bonne Technologie' },
        { id: 'maintenance-cij-planning', title: 'Maintenance CIJ : Planning et Bonnes Pratiques' }
      ]
    }
  };

  const article = articleContent[articleId || ''];

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-neutral-900 mb-4">Article Non Trouvé</h1>
          <p className="text-neutral-600 mb-8">
            L'article que vous recherchez n'existe pas ou a été supprimé.
          </p>
          <Link to="/fr/blog" className="btn btn-primary">
            Retour au Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Article Header */}
      <section className="py-16 bg-gradient-to-br from-brand-cyan-50 to-brand-magenta-50">
        <div className="max-w-4xl mx-auto px-8">
          <div className="mb-8">
            <Link 
              to="/fr/blog"
              className="inline-flex items-center gap-2 text-brand-cyan-600 hover:text-brand-cyan-700 font-medium mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour au Blog
            </Link>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-brand-cyan-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                {article.category}
              </span>
              <div className="flex items-center gap-4 text-sm text-neutral-600">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(article.publishDate).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {article.readTime}
                </div>
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            {article.title}
          </h1>
          
          <p className="text-xl text-neutral-700 mb-8">
            {article.heroContent}
          </p>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-neutral-600 hover:text-brand-cyan-600 transition-colors duration-base">
              <Share2 className="w-4 h-4" />
              Partager
            </button>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-8">
          <div className="prose prose-lg max-w-none">
            <div dangerouslySetInnerHTML={{ __html: article.content }} />
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-8">
            Articles Connexes
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {article.relatedArticles.map((relatedArticle: any) => (
              <Link
                key={relatedArticle.id}
                to={`/fr/blog/${relatedArticle.id}`}
                className="card group"
              >
                <div className="card-content">
                  <div className="flex items-center gap-2 mb-4">
                    <BookOpen className="w-5 h-5 text-brand-cyan-600" />
                    <span className="text-sm font-medium text-brand-cyan-600">
                      {article.category}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-neutral-900 group-hover:text-brand-cyan-600 transition-colors duration-base mb-2">
                    {relatedArticle.title}
                  </h3>
                  
                  <div className="text-brand-cyan-600 font-medium flex items-center gap-1">
                    Lire l'article
                    <ArrowLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform duration-base" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-brand-cyan-600 to-brand-magenta-600 text-white">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Besoin de Conseil Technique ?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Nos experts sont à votre disposition pour répondre à vos questions 
            sur l'impression industrielle et vous conseiller la meilleure solution.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/fr/contact"
              className="btn bg-white text-brand-cyan-600 hover:bg-neutral-100"
            >
              Demander un Conseil
            </Link>
            <a 
              href="https://wa.me/21671234567?text=Bonjour%2C%20je%20souhaite%20des%20conseils%20sur%20vos%20solutions%20d%27impression%20industrielle."
              className="btn border-white text-white hover:bg-white hover:text-brand-cyan-600"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}