import { motion } from 'framer-motion';
import { Send, CheckCircle, Home, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export function MerciPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-neutral-200">
        <div className="max-w-hero mx-auto px-8 py-4">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="PowerPrint" 
              className="h-8 w-auto"
            />
            <span className="text-xl font-bold text-neutral-900">
              PowerPrint
            </span>
          </Link>
        </div>
      </header>

      {/* Success Message */}
      <section className="flex-1 flex items-center justify-center py-20">
        <div className="max-w-2xl mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-2xl p-12 border border-neutral-200"
          >
            {/* Success Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-20 h-20 bg-semantic-success-600 rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <CheckCircle className="w-10 h-10 text-white" />
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h1 className="text-display-lg font-bold text-neutral-900 mb-6">
                Message Envoyé avec Succès !
              </h1>
              
              <p className="text-body-lg text-neutral-700 mb-8 leading-relaxed">
                Merci pour votre demande. Notre équipe technique va l'examiner et vous 
                contacter dans les <strong>24 heures ouvrables</strong> avec une proposition 
                personnalisée adaptée à vos besoins spécifiques.
              </p>
            </motion.div>

            {/* Next Steps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-brand-cyan-50 rounded-xl p-6 mb-8"
            >
              <h3 className="text-heading-sm font-bold text-brand-cyan-900 mb-4">
                Que va-t-il se passer maintenant ?
              </h3>
              <div className="space-y-3 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-brand-cyan-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">1</span>
                  </div>
                  <p className="text-sm text-brand-cyan-800">
                    <strong>Examen technique :</strong> Nos experts analyseront votre demande et vos contraintes
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-brand-cyan-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">2</span>
                  </div>
                  <p className="text-sm text-brand-cyan-800">
                    <strong>Proposition personnalisée :</strong> Vous recevrez une offre détaillée avec les meilleures solutions
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-brand-cyan-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">3</span>
                  </div>
                  <p className="text-sm text-brand-cyan-800">
                    <strong>Consultation gratuite :</strong> Nous organiserons un rendez-vous pour discuter de votre projet
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Contact Options */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
            >
              <a 
                href="tel:+21694275084"
                className="flex items-center justify-center gap-3 bg-gradient-to-br from-emerald-500 via-blue-500 to-cyan-500 hover:from-emerald-600 hover:via-blue-600 hover:to-cyan-600 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                <span>Appeler Maintenant</span>
              </a>
              
              <a 
                href="mailto:dhaferkallel444@gmail.com"
                className="flex items-center justify-center gap-3 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 hover:from-purple-600 hover:via-pink-600 hover:to-red-600 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Mail className="w-5 h-5" />
                <span>Email Direct</span>
              </a>
            </motion.div>

            {/* Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link 
                to="/"
                className="btn btn-primary flex items-center justify-center gap-2"
              >
                <Home className="w-4 h-4" />
                Retour à l'Accueil
              </Link>
              
              <Link 
                to="/contact"
                className="btn btn-secondary flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Nouvelle Demande
              </Link>
            </motion.div>

            {/* Emergency Contact */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8 pt-6 border-t border-neutral-200"
            >
              <p className="text-sm text-neutral-600">
                <strong>Urgence technique ?</strong> Appelez-nous au{' '}
                <a href="tel:+21694275084" className="text-brand-cyan-600 font-semibold hover:underline">
                  +216 94 275 084
                </a>{' '}
                - Disponible 24/7 pour les situations critiques
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-8">
        <div className="max-w-hero mx-auto px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img 
              src="/logo-footer.png" 
              alt="PowerPrint" 
              className="h-8 w-auto filter brightness-0 invert"
            />
            <span className="text-lg font-bold">
              PowerPrint - Impression & Marquage Industriel
            </span>
          </div>
          <p className="text-sm text-neutral-400">
            Votre spécialiste en impression industrielle à Manouba, Tunisie
          </p>
        </div>
      </footer>
    </div>
  );
}