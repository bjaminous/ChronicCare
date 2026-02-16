import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../logo.png';

const Home: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 glass px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <img src={logo} alt="ChronicCare Logo" className="w-10 h-10 object-contain" />
                    <span className="text-2xl font-bold bg-gradient-to-r from-primary-700 to-primary-500 bg-clip-text text-transparent">
                        ChronicCare
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/login" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
                        Connexion
                    </Link>
                    <Link to="/register" className="btn btn-primary shadow-lg shadow-primary-200/50">
                        Commencer
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-20 pb-16 px-6 lg:pt-32 lg:pb-24">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary-100 rounded-full blur-3xl opacity-30 animate-pulse delay-700"></div>
                </div>

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-fade-in-up">
                        <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 text-gray-900">
                            Prenez soin de votre <span className="text-primary-600">santé</span> durablement.
                        </h1>
                        <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
                            Une plateforme innovante pour le suivi des maladies chroniques. Connectez-vous avec vos médecins, suivez vos constantes et gérez votre parcours de soin en toute simplicité.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/register" className="btn btn-primary px-8 py-4 text-lg text-center shadow-xl shadow-primary-200/60">
                                Créer un compte
                            </Link>
                            <Link to="/login" className="btn bg-white text-gray-700 border border-gray-200 px-8 py-4 text-lg text-center hover:bg-gray-50 shadow-sm transition-all">
                                Voir mon dashboard
                            </Link>
                        </div>

                        <div className="mt-12 flex items-center gap-6">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-sm">
                                        <div className="w-full h-full bg-gradient-to-br from-primary-200 to-secondary-200 flex items-center justify-center text-xs font-bold text-gray-500">
                                            DR
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="text-sm text-gray-500 font-medium">
                                Approuvé par plus de <span className="text-primary-600 font-bold">500+</span> professionnels de santé
                            </div>
                        </div>
                    </div>

                    <div className="relative lg:block animate-fade-in">
                        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                            <div className="bg-gradient-to-br from-primary-600 to-secondary-600 p-1">
                                <div className="bg-white rounded-[22px] overflow-hidden">
                                    {/* Simple Placeholder Graphic */}
                                    <div className="aspect-[4/3] bg-primary-50 flex items-center justify-center relative">
                                        <div className="absolute inset-0 opacity-10 pointer-events-none">
                                            <svg className="w-full h-full" viewBox="0 0 100 100">
                                                <path d="M0 50 Q 25 25, 50 50 T 100 50" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                                <path d="M0 60 Q 30 40, 60 60 T 100 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                            </svg>
                                        </div>
                                        <div className="p-8 text-center">
                                            <div className="inline-flex p-4 bg-primary-100 rounded-2xl text-primary-600 mb-6">
                                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                                </svg>
                                            </div>
                                            <h3 className="text-2xl font-bold text-gray-800 mb-2">Suivi intelligent</h3>
                                            <p className="text-gray-500">Visualisez vos données de santé en temps réel</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary-400 rounded-full blur-2xl opacity-40"></div>
                        <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary-400 rounded-full blur-2xl opacity-40"></div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16 animate-fade-in">
                        <h2 className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4">Fonctionnalités</h2>
                        <h3 className="text-4xl font-bold text-gray-900 mb-4">Conçu pour tout l'écosystème de soin</h3>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Une interface adaptée à chaque profil pour une collaboration optimale et un suivi efficace.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Patient */}
                        <div className="card border border-gray-100 hover:shadow-xl transition-all hover:scale-105 duration-300">
                            <div className="bg-primary-50 w-12 h-12 rounded-xl flex items-center justify-center text-primary-600 mb-6 font-bold">P</div>
                            <h4 className="text-xl font-bold mb-3">Espace Patient</h4>
                            <p className="text-gray-500 mb-6">Suivez vos constantes, visualisez vos graphiques et communiquez avec vos soignants.</p>
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" /></svg>
                                    Historique complet
                                </li>
                                <li className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" /></svg>
                                    Graphiques interactifs
                                </li>
                            </ul>
                        </div>

                        {/* Medecin */}
                        <div className="card border border-gray-100 hover:shadow-xl transition-all hover:scale-105 duration-300">
                            <div className="bg-secondary-50 w-12 h-12 rounded-xl flex items-center justify-center text-secondary-600 mb-6 font-bold">M</div>
                            <h4 className="text-xl font-bold mb-3">Portail Médecin</h4>
                            <p className="text-gray-500 mb-6">Réceptionnez des alertes en temps réel et gérez votre patientèle efficacement.</p>
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-secondary-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" /></svg>
                                    Monitoring à distance
                                </li>
                                <li className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-secondary-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" /></svg>
                                    Alertes automatiques
                                </li>
                            </ul>
                        </div>

                        {/* Admin */}
                        <div className="card border border-gray-100 hover:shadow-xl transition-all hover:scale-105 duration-300">
                            <div className="bg-gray-100 w-12 h-12 rounded-xl flex items-center justify-center text-gray-600 mb-6 font-bold">A</div>
                            <h4 className="text-xl font-bold mb-3">Admin Console</h4>
                            <p className="text-gray-500 mb-6">Gérez les utilisateurs, surveillez les logs et assurez la sécurité du système.</p>
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" /></svg>
                                    Gestion des rôles
                                </li>
                                <li className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" /></svg>
                                    Audit complet
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="mt-auto py-12 bg-gray-900 text-white px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-2 text-white">
                        <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
                        <span className="text-xl font-bold">ChronicCare</span>
                    </div>
                    <div className="flex gap-8 text-gray-400 text-sm">
                        <a href="#" className="hover:text-primary-400">À propos</a>
                        <a href="#" className="hover:text-primary-400">Contact</a>
                        <a href="#" className="hover:text-primary-400">Mentions légales</a>
                    </div>
                    <div className="text-gray-500 text-sm">
                        &copy; 2026 ChronicCare. Tous droits réservés.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
