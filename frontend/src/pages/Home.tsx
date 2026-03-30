import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../logo.png';
import ThemeToggle from '../components/ThemeToggle';

const Home: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col transition-colors duration-300">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 glass px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2 group cursor-pointer">
                    <img src={logo} alt="VitaCare Logo" className="w-10 h-10 object-contain group-hover:rotate-12 transition-transform duration-300" />
                    <span className="text-2xl font-black bg-gradient-to-r from-primary-700 via-primary-500 to-secondary-500 dark:from-primary-400 dark:via-primary-300 dark:to-secondary-400 bg-clip-text text-transparent tracking-tight">
                        VitaCare
                    </span>
                </div>
                <div className="flex items-center gap-6">
                    <ThemeToggle />
                    <div className="flex items-center gap-4">
                        <Link to="/login" className="text-gray-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors">
                            Connexion
                        </Link>
                        <Link to="/register" className="btn btn-primary shadow-lg shadow-primary-200/50 dark:shadow-none">
                            Commencer
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-20 pb-16 px-6 lg:pt-32 lg:pb-24">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
                    <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary-400/20 dark:bg-primary-500/10 rounded-full blur-[120px] animate-pulse"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary-400/20 dark:bg-secondary-500/10 rounded-full blur-[100px] animate-pulse delay-700"></div>
                </div>

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-fade-in-up">
                        <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 text-gray-900 dark:text-white">
                            Prenez soin de votre <span className="text-primary-600 dark:text-primary-400">santé</span> durablement.
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-slate-400 mb-10 leading-relaxed max-w-xl">
                            Une plateforme innovante pour le suivi des maladies chroniques. Connectez-vous avec vos médecins, suivez vos constantes et gérez votre parcours de soin en toute simplicité.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/register" className="btn btn-primary px-8 py-4 text-lg text-center shadow-xl shadow-primary-200/60 dark:shadow-none">
                                Créer un compte
                            </Link>
                            <Link to="/login" className="btn bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200 border border-gray-200 dark:border-slate-700 px-8 py-4 text-lg text-center hover:bg-gray-50 dark:hover:bg-slate-700 shadow-sm transition-all">
                                Voir mon dashboard
                            </Link>
                        </div>

                        <div className="mt-12 flex items-center gap-6">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-12 h-12 rounded-full border-2 border-white dark:border-slate-800 bg-gray-200 dark:bg-slate-700 overflow-hidden shadow-sm">
                                        <div className="w-full h-full bg-gradient-to-br from-primary-200 to-secondary-200 dark:from-primary-900/40 dark:to-secondary-900/40 flex items-center justify-center text-xs font-bold text-gray-500 dark:text-slate-400">
                                            DR
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-slate-400 font-medium">
                                Approuvé par plus de <span className="text-primary-600 dark:text-primary-400 font-bold">500+</span> professionnels de santé
                            </div>
                        </div>
                    </div>

                    <div className="relative lg:block animate-fade-in">
                        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-700 group">
                            <div className="bg-gradient-to-br from-primary-500 via-secondary-500 to-primary-600 p-[2px] dark:from-primary-400 dark:via-secondary-400 dark:to-primary-500">
                                <div className="bg-white dark:bg-slate-900 rounded-[22px] overflow-hidden">
                                    {/* Simple Placeholder Graphic */}
                                    <div className="aspect-[4/3] bg-primary-50/50 dark:bg-slate-800/50 flex items-center justify-center relative overflow-hidden">
                                        <div className="absolute inset-0 opacity-10 dark:opacity-20 pointer-events-none">
                                            <svg className="w-full h-full" viewBox="0 0 100 100">
                                                <path d="M0 50 Q 25 25, 50 50 T 100 50" fill="none" stroke="currentColor" strokeWidth="0.5" className="animate-draw" />
                                                <path d="M0 60 Q 30 40, 60 60 T 100 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="animate-draw-delay" />
                                            </svg>
                                        </div>
                                        <div className="p-8 text-center relative z-20">
                                            <div className="inline-flex p-5 bg-primary-100 dark:bg-primary-900/40 rounded-3xl text-primary-600 dark:text-primary-400 mb-6 shadow-inner">
                                                <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                                </svg>
                                            </div>
                                            <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-3">Suivi intelligent</h3>
                                            <p className="text-gray-600 dark:text-slate-400 font-medium">Visualisez vos données de santé en temps réel</p>
                                        </div>
                                        {/* Floating decorative cards effect */}
                                        <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 dark:bg-white/5 backdrop-blur-md rounded-2xl border border-white/20 -rotate-12 translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-700"></div>
                                        <div className="absolute bottom-4 left-4 w-24 h-24 bg-primary-500/10 dark:bg-primary-400/5 backdrop-blur-md rounded-2xl border border-white/20 rotate-12 -translate-x-10 translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-700"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary-500 rounded-full blur-[80px] opacity-20 dark:opacity-10 animate-pulse"></div>
                        <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary-500 rounded-full blur-[80px] opacity-20 dark:opacity-10 animate-pulse delay-700"></div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white dark:bg-slate-900 px-6 transition-colors duration-300">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16 animate-fade-in">
                        <h2 className="text-primary-600 dark:text-primary-400 font-bold uppercase tracking-widest text-sm mb-4">Fonctionnalités</h2>
                        <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Conçu pour tout l'écosystème de soin</h3>
                        <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
                            Une interface adaptée à chaque profil pour une collaboration optimale et un suivi efficace.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Patient */}
                        <div className="card border border-gray-100 dark:border-slate-800 hover:shadow-xl transition-all hover:scale-105 duration-300">
                            <div className="bg-primary-50 dark:bg-primary-900/30 w-12 h-12 rounded-xl flex items-center justify-center text-primary-600 dark:text-primary-400 mb-6 font-bold">P</div>
                            <h4 className="text-xl font-bold mb-3 dark:text-white">Espace Patient</h4>
                            <p className="text-gray-500 dark:text-slate-400 mb-6">Suivez vos constantes, visualisez vos graphiques et communiquez avec vos soignants.</p>
                            <ul className="space-y-3 text-sm text-gray-600 dark:text-slate-400">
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
                        <div className="card border border-gray-100 dark:border-slate-800 hover:shadow-xl transition-all hover:scale-105 duration-300">
                            <div className="bg-secondary-50 dark:bg-secondary-900/30 w-12 h-12 rounded-xl flex items-center justify-center text-secondary-600 dark:text-secondary-400 mb-6 font-bold">M</div>
                            <h4 className="text-xl font-bold mb-3 dark:text-white">Portail Médecin</h4>
                            <p className="text-gray-500 dark:text-slate-400 mb-6">Réceptionnez des alertes en temps réel et gérez votre patientèle efficacement.</p>
                            <ul className="space-y-3 text-sm text-gray-600 dark:text-slate-400">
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
                        <div className="card border border-gray-100 dark:border-slate-800 hover:shadow-xl transition-all hover:scale-105 duration-300">
                            <div className="bg-gray-100 dark:bg-slate-800 w-12 h-12 rounded-xl flex items-center justify-center text-gray-600 dark:text-slate-400 mb-6 font-bold">A</div>
                            <h4 className="text-xl font-bold mb-3 dark:text-white">Admin Console</h4>
                            <p className="text-gray-500 dark:text-slate-400 mb-6">Gérez les utilisateurs, surveillez les logs et assurez la sécurité du système.</p>
                            <ul className="space-y-3 text-sm text-gray-600 dark:text-slate-400">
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
            <footer className="mt-auto py-12 bg-gray-900 dark:bg-slate-950 text-white px-6 border-t border-gray-800 dark:border-slate-800">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-2 text-white">
                        <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
                        <span className="text-xl font-bold">VitaCare</span>
                    </div>
                    <div className="flex gap-8 text-gray-400 dark:text-slate-500 text-sm">
                        <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition-colors">À propos</a>
                        <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition-colors">Contact</a>
                        <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition-colors">Mentions légales</a>
                        <Link to="/admin/login" className="text-gray-600 dark:text-slate-600 hover:text-white transition-colors border-l border-gray-700 pl-8 ml-4">Portail Admin</Link>
                    </div>
                    <div className="text-gray-500 dark:text-slate-600 text-sm">
                        &copy; 2026 VitaCare. Tous droits réservés.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
