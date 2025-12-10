import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    nom_complet: '',
    entreprise: '',
    secteur_activite: '',
    telephone: '',
    email: '',
    produit_solution_interet: '',
    description_besoin: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validate required fields
    const requiredFields = [
      { value: formData.nom_complet, name: 'Nom Complet' },
      { value: formData.entreprise, name: 'Entreprise' },
      { value: formData.secteur_activite, name: 'Secteur d\'Activité' },
      { value: formData.telephone, name: 'Téléphone' },
      { value: formData.email, name: 'Email' },
      { value: formData.description_besoin, name: 'Description du besoin' }
    ];
    
    const emptyFields = requiredFields.filter(field => !field.value.trim());
    
    if (emptyFields.length > 0) {
      alert('Merci de remplir tous les champs obligatoires.');
      return;
    }
    
    // Build WhatsApp message with ultra-safe formatting
    let message = `Nouvelle demande via le site PowerPrint\n\n`;
    message += `Nom: ${formData.nom_complet}\n`;
    message += `Entreprise: ${formData.entreprise}\n`;
    message += `Secteur: ${formData.secteur_activite}\n`;
    message += `Tel: ${formData.telephone}\n`;
    message += `Email: ${formData.email}\n`;
    
    if (formData.produit_solution_interet) {
      message += `Produit: ${formData.produit_solution_interet}\n`;
    }
    
    message += `\nBesoin: ${formData.description_besoin}\n`;
    message += `Date: ${new Date().toLocaleDateString('fr-FR')}`;
    
    // Use multiple encoding strategies for maximum compatibility
    const encodedMessage = encodeURIComponent(message);
    
    // WhatsApp business number
    const whatsappNumber = '21694275084';
    
    // Try different WhatsApp URL formats for better compatibility
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Copy message to clipboard as backup
    try {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(message).then(() => {
          console.log('Message copied to clipboard as backup');
        }).catch(() => {
          console.log('Failed to copy to clipboard');
        });
      }
    } catch (error) {
      console.log('Clipboard access not available');
    }
    
    // Open WhatsApp with the encoded message
    try {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      
      // Show helpful instruction to user
      setTimeout(() => {
        alert('WhatsApp s\'est ouvert. Si le message n\'est pas pré-rempli dans l\'app:\n\n1. Collez le message (copié automatiquement)\n2. Ou copiez depuis: ' + message);
      }, 1000);
      
    } catch (error) {
      console.log('WhatsApp failed to open:', error);
      // Show manual instructions with the message
      const userConfirmed = confirm('WhatsApp n\'a pas pu s\'ouvrir. Voulez-vous copier le message et l\'envoyer manuellement sur WhatsApp?\n\nMessage:\n' + message);
      
      if (userConfirmed) {
        try {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(message);
            window.open(`https://wa.me/${whatsappNumber}`, '_blank');
            alert('Message copié! Ouvrez WhatsApp et collez le message.');
          } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = message;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            window.open(`https://wa.me/${whatsappNumber}`, '_blank');
            alert('Message copié! Ouvrez WhatsApp et collez le message.');
          }
        } catch (clipboardError) {
          alert('Copiez manuellement ce message et envoyez-le sur WhatsApp:\n\n' + message);
        }
      }
    }
    
    // Reset form after successful submission
    setTimeout(() => {
      setFormData({
        nom_complet: '',
        entreprise: '',
        secteur_activite: '',
        telephone: '',
        email: '',
        produit_solution_interet: '',
        description_besoin: ''
      });
    }, 2000);
  };
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-brand-cyan-600 via-brand-magenta-600 to-purple-600">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
            backgroundSize: '100% 100%'
          }} />
        </div>

        <div className="relative z-10 max-w-hero mx-auto px-8">
          <motion.div
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-black/80 backdrop-blur-sm px-6 py-3 rounded-full mb-6"
            >
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
              <span className="text-sm font-bold text-white">Disponibles 24/7 pour vos urgences</span>
            </motion.div>
            
            <h1 className="text-display-xl font-bold mb-6 drop-shadow-lg text-black">
              Contactez Nos Experts en<br />Impression Industrielle
            </h1>
            <p className="text-body-xl text-black/90 max-w-3xl mx-auto leading-relaxed font-semibold">
              Notre équipe technique est à votre disposition pour vous conseiller et vous proposer 
              des solutions d'impression industrielle sur mesure, adaptées à vos besoins spécifiques.
            </p>
            
            <motion.div
              className="flex flex-wrap gap-4 justify-center mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <a 
                href="tel:+21694275084"
                className="relative group bg-gradient-to-br from-emerald-500 via-blue-500 to-cyan-500 hover:from-emerald-600 hover:via-blue-600 hover:to-cyan-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-white/20 hover:border-white/40"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-xl transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                <div className="relative flex items-center justify-center gap-3">
                  <Phone className="w-5 h-5 drop-shadow-lg animate-pulse group-hover:animate-none" />
                  <span className="text-lg font-semibold tracking-wide">Appeler Maintenant</span>
                </div>
              </a>
              <a 
                href="https://wa.me/21694275084?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20vos%20solutions%20d%27impression%20industrielle%20PowerPrint."
                target="_blank"
                rel="noopener noreferrer"
                className="relative group bg-gradient-to-br from-green-400 via-green-500 to-emerald-600 hover:from-green-500 hover:via-emerald-500 hover:to-green-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-green-300/50 hover:border-green-200"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-xl transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                <div className="relative flex items-center justify-center gap-3">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                    alt="WhatsApp" 
                    className="w-5 h-5 drop-shadow-lg filter brightness-0 invert animate-bounce group-hover:animate-none"
                  />
                  <span className="text-lg font-semibold tracking-wide">WhatsApp Direct</span>
                </div>
              </a>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Decorative Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-16 fill-current text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" />
          </svg>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="max-w-hero mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-display-lg font-bold text-neutral-900 mb-8">
                  Demande de Devis Personnalisé
                </h2>
                
                <form 
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-field">
                      <label htmlFor="name" className="form-label">
                        Nom Complet *
                      </label>
                      <input
                        type="text"
                        id="nom_complet"
                        name="nom_complet"
                        value={formData.nom_complet}
                        onChange={handleInputChange}
                        required
                        className="form-input"
                        placeholder="Votre nom complet"
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="company" className="form-label">
                        Entreprise *
                      </label>
                      <input
                        type="text"
                        id="entreprise"
                        name="entreprise"
                        value={formData.entreprise}
                        onChange={handleInputChange}
                        required
                        className="form-input"
                        placeholder="Nom de votre entreprise"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-field">
                      <label htmlFor="sector" className="form-label">
                        Secteur d'Activité *
                      </label>
                      <select
                        id="secteur_activite"
                        name="secteur_activite"
                        value={formData.secteur_activite}
                        onChange={handleInputChange}
                        required
                        className="form-input"
                      >
                        <option value="">Sélectionnez votre secteur</option>
                        <option value="Alimentaire & Boissons">Alimentaire & Boissons</option>
                        <option value="Industrie Chimique">Industrie Chimique</option>
                        <option value="Automobile">Automobile</option>
                        <option value="Pharmaceutique">Pharmaceutique</option>
                        <option value="Cosmétiques">Cosmétiques</option>
                        <option value="Textile">Textile</option>
                        <option value="Électronique">Électronique</option>
                        <option value="Pharmacie">Pharmacie</option>
                        <option value="Autre">Autre</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="phone" className="form-label">
                        Téléphone *
                      </label>
                      <input
                        type="tel"
                        id="telephone"
                        name="telephone"
                        value={formData.telephone}
                        onChange={handleInputChange}
                        required
                        className="form-input"
                        placeholder="+216 XX XXX XXX"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-field">
                      <label htmlFor="email" className="form-label">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="form-input"
                        placeholder="votre.email@entreprise.tn"
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="productInterest" className="form-label">
                        Produit/Solution d'Intérêt
                      </label>
                      <select
                        id="produit_solution_interet"
                        name="produit_solution_interet"
                        value={formData.produit_solution_interet}
                        onChange={handleInputChange}
                        className="form-input"
                      >
                        <option value="">Sélectionnez un produit</option>
                        <option value="Imprimantes CIJ">Imprimantes CIJ</option>
                        <option value="Systèmes TIJ">Systèmes TIJ</option>
                        <option value="Marquage Laser">Marquage Laser</option>
                        <option value="TTO (Thermal Transfer Overprinting)">TTO (Thermal Transfer Overprinting)</option>
                        <option value="Consommables & Encres">Consommables & Encres</option>
                        <option value="Service & Maintenance">Service & Maintenance</option>
                        <option value="Formation">Formation</option>
                        <option value="Autre">Autre</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="message" className="form-label">
                      Description de votre Besoin *
                    </label>
                    <textarea
                      id="description_besoin"
                      name="description_besoin"
                      value={formData.description_besoin}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="form-input resize-none"
                      placeholder="Décrivez votre projet, vos contraintes techniques, les volumes de production, les matériaux à marquer, etc."
                    />
                  </div>

                  <div className="bg-brand-cyan-50 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-brand-cyan-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="text-sm font-semibold text-brand-cyan-900 mb-1">
                          Engagement de Réponse
                        </h4>
                        <p className="text-sm text-brand-cyan-700">
                          Nous nous engageons à vous répondre dans les 24h ouvrables avec 
                          une proposition personnalisée adaptée à vos besoins spécifiques.
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-full flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Envoyer ma Demande
                  </button>

                  <p className="text-xs text-neutral-500 text-center">
                    En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe. 
                    Vos données sont protégées et ne seront jamais partagées.
                  </p>
                </form>
              </motion.div>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-1">
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {/* Contact Info Cards */}
                <div className="space-y-4">


                  <motion.div 
                    className="bg-white rounded-xl shadow-xl p-6 border border-neutral-200 hover:shadow-2xl transition-all duration-300 hover:scale-105"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-brand-magenta-600 to-brand-magenta-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-heading-sm font-bold text-neutral-900">
                          Direction & Administration
                        </h3>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <img 
                        src="/images/115893.png" 
                        alt="Direction Team" 
                        className="w-20 h-20 rounded-lg object-cover shadow-md flex-shrink-0"
                      />
                      <div className="flex-1 space-y-3">
                        <div className="bg-gradient-to-r from-brand-cyan-50 to-brand-magenta-50 rounded-lg p-3">
                          <div className="text-xs text-brand-cyan-700 font-semibold uppercase tracking-wide mb-1">Administration</div>
                          <a href="tel:+21698100638" className="block text-brand-cyan-700 hover:text-brand-cyan-800 font-bold text-sm transition-all duration-300 hover:translate-x-1">
                            +216 98 100 638
                          </a>
                          <a href="mailto:h.benali@powerprint.tn" className="block text-neutral-700 hover:text-brand-cyan-600 font-medium text-xs transition-all duration-300 hover:translate-x-1 break-all">
                            h.benali@powerprint.tn
                          </a>
                        </div>
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-3">
                          <div className="text-xs text-purple-700 font-semibold uppercase tracking-wide mb-1">Directeur Général</div>
                          <a href="tel:+21694275084" className="block text-purple-700 hover:text-purple-800 font-bold text-sm transition-all duration-300 hover:translate-x-1">
                            +216 94 275 084
                          </a>
                          <a href="mailto:mgharbi@powerprint.tn" className="block text-neutral-700 hover:text-purple-600 font-medium text-xs transition-all duration-300 hover:translate-x-1 break-all">
                            mgharbi@powerprint.tn
                          </a>
                        </div>
                        <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-3">
                          <div className="text-xs text-orange-700 font-semibold uppercase tracking-wide mb-1">Direction Commerciale</div>
                          <a href="tel:+21699194870" className="block text-orange-700 hover:text-orange-800 font-bold text-sm transition-all duration-300 hover:translate-x-1">
                            +216 99 194 870
                          </a>
                          <a href="mailto:Direction.commerciale@powerprint.tn" className="block text-neutral-700 hover:text-orange-600 font-medium text-xs transition-all duration-300 hover:translate-x-1 break-all">
                            Direction.commerciale@powerprint.tn
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>


                </div>

                {/* WhatsApp CTA */}
                <motion.div 
                  className="bg-gradient-to-br from-semantic-success-50 to-semantic-success-100 rounded-xl shadow-xl p-6 border-2 border-semantic-success-200 hover:shadow-2xl transition-all duration-300 hover:scale-105"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-semantic-success-600 rounded-xl flex items-center justify-center shadow-lg animate-pulse">
                      <img 
                        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                        alt="WhatsApp" 
                        className="w-6 h-6 text-white filter brightness-0 invert"
                      />
                    </div>
                    <div>
                      <h3 className="text-heading-sm font-bold text-semantic-success-900">
                        Contact Direct WhatsApp
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-semantic-success-800 mb-4 font-medium">
                    Besoin d'une réponse immédiate ? Contactez-nous directement sur WhatsApp 
                    pour un conseil technique rapide et personnalisé.
                  </p>
                  <a 
                    href="https://wa.me/21694275084?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20vos%20solutions%20d%27impression%20industrielle."
                    className="group relative bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 w-full flex items-center justify-center gap-2 border border-green-400/50 hover:border-green-300"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                      alt="WhatsApp" 
                      className="w-4 h-4 filter brightness-0 invert group-hover:animate-pulse"
                    />
                    <span className="text-sm font-medium tracking-wide">Discuter sur WhatsApp</span>
                  </a>
                </motion.div>

                {/* Business Hours */}
                <motion.div 
                  className="bg-white rounded-xl shadow-xl p-6 border border-neutral-200 hover:shadow-2xl transition-all duration-300"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-heading-sm font-bold text-neutral-900">
                        Horaires d'Ouverture
                      </h3>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 px-3 bg-neutral-50 rounded-lg">
                      <span className="text-sm font-medium text-neutral-700">Lundi - Vendredi</span>
                      <span className="font-bold text-brand-cyan-600">8h00 - 17h00</span>
                    </div>
                    <div className="flex justify-between items-center py-2 px-3 bg-neutral-50 rounded-lg">
                      <span className="text-sm font-medium text-neutral-700">Samedi</span>
                      <span className="font-bold text-brand-cyan-600">8h00 - 12h00</span>
                    </div>
                    <div className="flex justify-between items-center py-2 px-3 bg-gradient-to-r from-semantic-success-50 to-semantic-success-100 rounded-lg border border-semantic-success-200">
                      <span className="text-sm font-bold text-semantic-success-900">Support d'Urgence</span>
                      <span className="font-bold text-semantic-success-700 flex items-center gap-1">
                        <div className="w-2 h-2 bg-semantic-success-600 rounded-full animate-pulse" />
                        24/7
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Service Areas */}
                <motion.div 
                  className="bg-gradient-to-br from-neutral-50 to-brand-cyan-50 rounded-xl shadow-lg p-6 border border-neutral-200"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <h4 className="text-heading-sm font-bold text-neutral-900 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-brand-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Zones d'Intervention
                  </h4>
                  <div className="space-y-3">
                    {[
                      'Grand Tunis (Tunis, Ariana, Manouba, Ben Arous)',
                      'Nord (Bizerte, Beja, Jendouba, Kef)',
                      'Centre (Sfax, Sousse, Kairouan, Monastir)',
                      'Sud (Médenine, Gabès, Gafsa, Djerba)'
                    ].map((area, index) => (
                      <motion.div 
                        key={area} 
                        className="flex items-center gap-3 p-2 hover:bg-white rounded-lg transition-all duration-200"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
                      >
                        <div className="w-2 h-2 bg-brand-cyan-600 rounded-full flex-shrink-0" />
                        <span className="text-sm font-medium text-neutral-700">{area}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gradient-to-br from-neutral-50 to-brand-cyan-50">
        <div className="max-w-hero mx-auto px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-display-lg font-bold text-neutral-900 mb-4">
              Notre Localisation
            </h2>
            <p className="text-body-lg text-neutral-700 max-w-2xl mx-auto">
              Situés stratégiquement à Manouba, nous intervenons rapidement dans toute la Tunisie 
              avec notre équipe technique professionnelle.
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Google Maps Embed */}
            <div className="relative w-full h-[500px] bg-neutral-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3193.163929!2d10.0888589!3d36.8076474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQ4JzI3LjUiTiAxMMKwMDUnMTkuOSJF!5e0!3m2!1sen!2s!4v1699999999999!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
                title="PowerPrint Location - Ave Hédi Chaker, Manouba, Tunisia"
                className="w-full h-full"
              />
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-4 max-w-xs">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-brand-cyan-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 text-sm mb-1">PowerPrint</h3>
                    <p className="text-xs text-neutral-600">
                      Ave Hédi Chaker<br />
                      Manouba 2010, Tunisie
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 right-4">
                <a 
                  href="https://maps.app.goo.gl/2gKwhRtVRbpX6cAp8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-cyan-600 hover:bg-brand-cyan-700 text-white px-4 py-2 rounded-lg shadow-lg transition-all duration-300 text-sm font-medium flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Itinéraire
                </a>
              </div>
            </div>
            
            {/* Location Details */}
            <div className="p-8 bg-gradient-to-r from-brand-cyan-50 to-brand-magenta-50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <div className="w-12 h-12 bg-brand-cyan-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                  </div>
                  <div className="font-bold text-neutral-900 mb-1">Distance de Tunis</div>
                  <div className="text-sm text-neutral-600">~15 minutes en voiture</div>
                  <div className="text-xs text-brand-cyan-600 mt-1">Accès rapide</div>
                </motion.div>

                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div className="w-12 h-12 bg-brand-magenta-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </div>
                  <div className="font-bold text-neutral-900 mb-1">Proximité Aéroport</div>
                  <div className="text-sm text-neutral-600">À 2 km de Tunis-Carthage</div>
                  <div className="text-xs text-brand-magenta-600 mt-1">Très accessible</div>
                </motion.div>

                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="w-12 h-12 bg-semantic-success-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                    </svg>
                  </div>
                  <div className="font-bold text-neutral-900 mb-1">Parking Gratuit</div>
                  <div className="text-sm text-neutral-600">Espace sécurisé disponible</div>
                  <div className="text-xs text-semantic-success-600 mt-1">Facilité d'accès</div>
                </motion.div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 pt-8 border-t border-neutral-200">
                <a 
                  href="https://maps.app.goo.gl/2gKwhRtVRbpX6cAp8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  Ouvrir dans Google Maps
                </a>
                <a 
                  href="tel:+21694275084"
                  className="btn btn-secondary flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Appeler pour Directions
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>


    </div>
  );
}