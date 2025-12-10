import React from 'react';
import { ArrowLeft, Download, Phone, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductPageProps {
  productName: string;
  productDescription: string;
  features: string[];
  applications: string[];
  technicalSpecs?: string[];
  imageUrl?: string;
  brochureUrl?: string;
}

export function ProductPage({ 
  productName, 
  productDescription, 
  features, 
  applications, 
  technicalSpecs,
  imageUrl,
  brochureUrl 
}: ProductPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-brand-cyan-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <Link to="/fr/produits" className="hover:text-brand-cyan-600">Produits</Link>
            <span>/</span>
            <span className="text-neutral-900">{productName}</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center gap-2 mb-4">
            <Link 
              to="/fr/produits" 
              className="flex items-center gap-1 text-brand-cyan-400 hover:text-brand-cyan-300"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux Produits
            </Link>
          </div>
          <h1 className="text-5xl font-bold mb-6">{productName}</h1>
          <p className="text-xl text-neutral-300 max-w-3xl">{productDescription}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          {imageUrl && (
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <img 
                src={imageUrl} 
                alt={productName}
                className="w-full h-auto rounded-lg"
              />
            </div>
          )}

          {/* Product Info */}
          <div className="space-y-8">
            {/* Features */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Caractéristiques Principales</h2>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-brand-cyan-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-neutral-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Applications */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Applications</h2>
              <ul className="space-y-3">
                {applications.map((application, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-brand-cyan-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-neutral-700">{application}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        {technicalSpecs && technicalSpecs.length > 0 && (
          <div className="mt-12">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Spécifications Techniques</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {technicalSpecs.map((spec, index) => (
                  <div key={index} className="border-l-4 border-brand-cyan-600 pl-4">
                    <span className="text-neutral-700">{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-12 bg-brand-cyan-600 text-white rounded-xl p-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Intéressé par ce Produit ?</h2>
            <p className="text-xl text-brand-cyan-100 mb-8">
              Nos experts sont à votre disposition pour vous conseiller et vous proposer la solution la plus adaptée à vos besoins.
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
                href="https://wa.me/21694275084?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20le%20produit%20{productName.replace(/ /g, '%20')}."
                className="btn bg-brand-cyan-700 text-white hover:bg-brand-cyan-800 inline-flex items-center justify-center gap-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
              {brochureUrl && (
                <a 
                  href={brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-brand-cyan-700 text-white hover:bg-brand-cyan-800 inline-flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Télécharger Brochure
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}