import React, { useState, useEffect } from 'react';
import { chatbotService, MedicalTerm } from '../../services/chatbotService';

const ChatbotPage: React.FC = () => {
    const [terms, setTerms] = useState<MedicalTerm[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadTerms();
    }, []);

    const loadTerms = async () => {
        try {
            const data = await chatbotService.getMedicalTerms();
            setTerms(data);
        } catch (error) {
            console.error('Failed to load glossary:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            if (searchQuery.trim()) {
                const data = await chatbotService.searchMedicalTerms(searchQuery);
                setTerms(data);
            } else {
                await loadTerms();
            }
        } catch (error) {
            console.error('Search failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <header className="mb-10 text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Glossaire Médical</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Consultez les termes médicaux essentiels et comprenez mieux vos mesures de santé.
                    Pour toute question spécifique, utilisez notre chatbot assistant.
                </p>
            </header>

            {/* Search Bar */}
            <div className="mb-12">
                <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Rechercher un terme (ex: Glycémie, Tension...)"
                        className="w-full px-6 py-4 rounded-2xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-[#2ECC71] focus:border-transparent outline-none text-lg transition-all pr-16"
                    />
                    <button
                        type="submit"
                        className="absolute right-3 top-2 bottom-2 bg-[#2ECC71] text-white px-5 rounded-xl hover:bg-[#27ae60] transition-all"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                    </button>
                </form>
            </div>

            {/* Terms Grid */}
            {isLoading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2ECC71]"></div>
                </div>
            ) : terms.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {terms.map((term) => (
                        <div key={term.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold text-gray-900">{term.terme}</h2>
                                {term.niveauRisque && (
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${term.niveauRisque === 'Critique' ? 'bg-red-100 text-red-700' :
                                        term.niveauRisque === 'Élevé' ? 'bg-orange-100 text-orange-700' :
                                            'bg-blue-100 text-blue-700'
                                        }`}>
                                        Risque: {term.niveauRisque}
                                    </span>
                                )}
                            </div>
                            <div className="mb-4">
                                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Définition</h3>
                                <p className="text-gray-700 text-sm leading-relaxed">{term.definitionSimple}</p>
                            </div>
                            {term.conseils && (
                                <div className="mt-auto pt-4 border-t border-gray-50 flex items-start gap-3 text-emerald-800 italic text-sm">
                                    <span className="text-lg">💡</span>
                                    <p>{term.conseils}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                    <div className="text-4xl mb-4">🔍</div>
                    <h3 className="text-xl font-semibold text-gray-800">Aucun terme trouvé</h3>
                    <p className="text-gray-500">Essayez une autre recherche ou parcourez la liste complète.</p>
                    <button
                        onClick={() => { setSearchQuery(''); loadTerms(); }}
                        className="mt-6 text-[#2ECC71] font-medium hover:underline"
                    >
                        Afficher tous les termes
                    </button>
                </div>
            )}

            {/* Support Disclaimer */}
            <footer className="mt-20 p-8 bg-amber-50 rounded-3xl border border-amber-100 text-center">
                <span className="text-2xl mb-4 block">⚠️</span>
                <h4 className="text-amber-900 font-bold mb-2">Avertissement Médical</h4>
                <p className="text-amber-800 text-sm max-w-3xl mx-auto leading-relaxed">
                    Les informations contenues dans ce glossaire sont fournies à titre purement informatif et pédagogique.
                    Elles ne constituent pas un avis médical professionnel, un diagnostic ou un traitement.
                    Consultez toujours votre médecin ou un professionnel de santé qualifié pour toute question concernant une condition médicale.
                </p>
            </footer>
        </div>
    );
};

export default ChatbotPage;
