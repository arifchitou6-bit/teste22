'use client';

import React, { useState } from 'react';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white">
      
      {/* 1. EN-TÊTE / NAVIGATION */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/70 border-b border-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="text-lg sm:text-xl font-bold bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent truncate">
            MonEntreprise
          </div>
          
          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#services" className="hover:text-white transition">Services</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </nav>
          
          {/* Bouton CTA Desktop */}
          <a href="#contact" className="hidden sm:inline-block text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition shadow-lg shadow-indigo-600/20">
            Démarrer
          </a>
          
          {/* Bouton Menu Mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-slate-900 hover:bg-slate-800 transition"
            aria-label="Ouvrir le menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {/* Menu Mobile */}
        {menuOpen && (
          <div className="md:hidden border-t border-slate-900 bg-slate-900/50 backdrop-blur-md">
            <nav className="px-4 py-4 space-y-3">
              <a href="#services" onClick={() => setMenuOpen(false)} className="block px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900 transition">
                Services
              </a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="block px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900 transition">
                Contact
              </a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="block px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition text-center">
                Démarrer un projet
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* 2. SECTION HERO (ACCUEIL) */}
      <section className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-12 sm:pb-20 text-center flex flex-col items-center justify-center min-h-[60vh] sm:min-h-[70vh]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 sm:w-80 sm:h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <span className="px-3 py-1 text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-4 sm:mb-6">
          Disponible pour de nouveaux projets
        </span>
        
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight bg-linear-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent leading-tight max-w-4xl">
          Des solutions web modernes pour votre entreprise
        </h1>
        
        <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Création de sites internet performants, sur-mesure et optimisés pour le référencement avec Next.js et Tailwind CSS.
        </p>
        
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto sm:items-center">
          <a href="#contact" className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-white text-slate-950 font-semibold hover:bg-slate-200 transition text-center shadow-xl">
            Me contacter
          </a>
          <a href="#services" className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-slate-900 text-slate-300 font-semibold border border-slate-800 hover:bg-slate-800 transition text-center">
            Voir mes services
          </a>
        </div>
      </section>

      {/* 3. SECTION SERVICES (GRILLE) */}
      <section id="services" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 md:py-24 border-t border-slate-900">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">Mes Services</h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-400 max-w-xl mx-auto">Tout ce dont vous avez besoin pour propulser votre activité en ligne.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {/* Carte 1 */}
          <div className="group bg-slate-900/40 p-6 sm:p-8 rounded-2xl border border-slate-900 hover:border-slate-800 transition duration-300">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 text-2xl mb-4 sm:mb-6 group-hover:scale-110 transition duration-300">
              💻
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">Développement Web</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Sites vitrines ou applications web complexes, codés proprement pour être rapides et sécurisés.
            </p>
          </div>

          {/* Carte 2 */}
          <div className="group bg-slate-900/40 p-6 sm:p-8 rounded-2xl border border-slate-900 hover:border-slate-800 transition duration-300">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 text-2xl mb-4 sm:mb-6 group-hover:scale-110 transition duration-300">
              🎨
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">Design UI/UX</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Des interfaces épurées, modernes et centrées sur l'expérience utilisateur pour maximiser vos conversions.
            </p>
          </div>

          {/* Carte 3 */}
          <div className="group bg-slate-900/40 p-6 sm:p-8 rounded-2xl border border-slate-900 hover:border-slate-800 transition duration-300">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-400 text-2xl mb-4 sm:mb-6 group-hover:scale-110 transition duration-300">
              🚀
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">Optimisation SEO</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Structure de code optimisée pour les moteurs de recherche afin de grimper dans les résultats Google.
            </p>
          </div>
        </div>
      </section>

      {/* 4. SECTION FORMULAIRE DE CONTACT */}
      <section id="contact" className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-20 md:py-24 border-t border-slate-900">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Discutons de votre projet</h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-400">Remplissez ce formulaire et je vous répondrai sous 24 heures.</p>
        </div>

        <form className="space-y-4 sm:space-y-6 bg-slate-900/20 p-6 sm:p-8 rounded-2xl border border-slate-900">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-2">Nom complet</label>
              <input type="text" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition text-sm" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-2">Adresse Email</label>
              <input type="email" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition text-sm" placeholder="john@example.com" />
            </div>
          </div>
          <div>
            <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-2">Votre Message</label>
            <textarea rows={4} className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition resize-none text-sm" placeholder="Décrivez votre projet en quelques mots..."></textarea>
          </div>
          <button type="submit" className="w-full py-3 sm:py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition shadow-lg shadow-indigo-600/10 text-sm sm:text-base">
            Envoyer le message
          </button>
        </form>
      </section>

      {/* 5. PIED DE PAGE */}
      <footer className="border-t border-slate-900 bg-slate-950 text-center py-6 sm:py-8 px-4 text-xs sm:text-sm text-slate-600">
        <p>© {new Date().getFullYear()} MonEntreprise. Tous droits réservés.</p>
      </footer>

    </div>
  );
}