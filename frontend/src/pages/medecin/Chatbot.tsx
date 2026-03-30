import React, { useState, useEffect } from 'react';
import { chatbotService, MedicalTerm } from '../../services/chatbotService';

const MedecinChatbotPage: React.FC = () => {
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
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Glossaire Médical Expert</h1>
                    <p className="text-gray-600 dark:text-slate-400">
                        Outil d'aide à la consultation et à l'éducation thérapeutique.
                    </p>
                </div>
                <div className="bg-emerald-50 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400 px-4 py-2 rounded-xl border border-emerald-100 dark:border-emerald-800 text-sm font-medium">
                    Vue : Professionnel de santé
                </div>
            </header>

            {/* Search Bar */}
            <div className="mb-12">
                <form onSubmit={handleSearch} className="relative max-w-3xl">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Rechercher une pathologie, un indicateur..."
                        className="w-full px-6 py-4 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2ECC71] dark:focus:ring-[#2ECC71]/50 focus:border-transparent outline-none transition-all pr-16"
                    />
                    <button
                        type="submit"
                        className="absolute right-3 top-2 bottom-2 bg-[#2ECC71] text-white px-5 rounded-xl hover:bg-[#27ae60] transition-all"
                    >
                        Rechercher
                    </button>
                </form>
            </div>

            {/* Terms Table */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-slate-800/50 border-b border-gray-100 dark:border-slate-800">
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">Terme</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">Définition Médicale</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">Niveau Risque</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {isLoading ? (
                                <tr>
                                    <td colSpan={3} className="px-6 py-10 text-center">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2ECC71] mx-auto"></div>
                                    </td>
                                </tr>
                            ) : terms.length > 0 ? (
                                terms.map((term) => (
                                    <tr key={term.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/20 transition-colors cursor-pointer">
                                        <td className="px-6 py-5 align-top">
                                            <div className="font-bold text-gray-900 dark:text-white border-l-4 border-[#2ECC71] pl-3">
                                                {term.terme}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed mb-3">
                                                {term.definitionMedicale}
                                            </p>
                                            {term.conseils && (
                                                <div className="text-[11px] bg-amber-50 dark:bg-amber-900/30 text-amber-900 dark:text-amber-400 p-2 rounded-lg border border-amber-100 dark:border-amber-800 inline-block italic">
                                                    Note : {term.conseils}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-5 align-top">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${term.niveauRisque === 'Critique' ? 'bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-400' :
                                                    term.niveauRisque === 'Élevé' ? 'bg-orange-100 dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                                                        'bg-blue-100 dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'
                                                }`}>
                                                {term.niveauRisque || 'Standard'}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} className="px-6 py-20 text-center text-gray-500 dark:text-slate-500">
                                        Aucun terme ne correspond à votre recherche.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MedecinChatbotPage;
