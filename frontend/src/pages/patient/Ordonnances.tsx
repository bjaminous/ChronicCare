import React, { useEffect, useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { ordonnanceService } from '../../services/ordonnance.service';
import { Ordonnance } from '../../types/ordonnance.types';
import { generateOrdonnancePDF } from '../../utils/pdfGenerator';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const PatientOrdonnances: React.FC = () => {
    const [ordonnances, setOrdonnances] = useState<Ordonnance[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchOrdonnances = async () => {
            try {
                const data = await ordonnanceService.getMyOrdonnances();
                setOrdonnances(data);
            } catch (err) {
                console.error('Erreur lors du chargement des ordonnances:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchOrdonnances();
    }, []);

    const filteredOrdonnances = ordonnances.filter(o => 
        o.medicaments.some(m => m.nom.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (o.medecin?.user?.lastName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (o.instructions || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="animate-pulse space-y-6">
                <div className="h-10 bg-gray-200 rounded w-1/4"></div>
                <div className="h-12 bg-gray-200 rounded max-w-md"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="h-48 bg-gray-200 rounded"></div>
                    <div className="h-48 bg-gray-200 rounded"></div>
                    <div className="h-48 bg-gray-200 rounded"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Mes Ordonnances</h1>
                    <p className="text-gray-600 mt-1">Consultez et téléchargez vos prescriptions médicales.</p>
                </div>
            </div>

            {/* Search Bar */}
            <div className="max-w-md">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input
                        type="search"
                        placeholder="Rechercher par médicament, médecin, note..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredOrdonnances.length > 0 ? (
                    filteredOrdonnances.map((ordonnance) => (
                        <Card key={ordonnance.id} className="flex flex-col h-full hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 mb-2">
                                        {format(new Date(ordonnance.date), 'dd MMMM yyyy', { locale: fr })}
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900">Dr. {ordonnance.medecin?.user?.lastName}</h3>
                                    <p className="text-sm text-gray-500">{ordonnance.medicaments.length} médicament(s) prescrits</p>
                                </div>
                                <div className="p-2 bg-primary-50 text-primary-600 rounded-lg">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                            </div>

                            <div className="flex-grow space-y-3 mt-2">
                                <div className="space-y-2">
                                    {ordonnance.medicaments.slice(0, 3).map((med, idx) => (
                                        <div key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                                            <span className="text-primary-500 mt-1 flex-shrink-0">•</span>
                                            <div>
                                                <p className="font-semibold text-gray-800">{med.nom}</p>
                                                <p className="text-xs">{med.posologie} - {med.duree}</p>
                                            </div>
                                        </div>
                                    ))}
                                    {ordonnance.medicaments.length > 3 && (
                                        <p className="text-xs text-gray-400 italic mt-2">
                                            + {ordonnance.medicaments.length - 3} autre(s) médicament(s)
                                        </p>
                                    )}
                                </div>
                                
                                {ordonnance.instructions && (
                                    <div className="pt-2 mt-2 border-t border-gray-100">
                                        <p className="text-xs font-medium text-gray-700">Instructions :</p>
                                        <p className="text-xs text-gray-500 italic line-clamp-2">{ordonnance.instructions}</p>
                                    </div>
                                )}
                            </div>

                            <div className="pt-4 mt-4 border-t border-gray-100">
                                <Button
                                    variant="outline"
                                    className="w-full flex justify-center items-center gap-2"
                                    onClick={() => generateOrdonnancePDF(ordonnance)}
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                    </svg>
                                    Télécharger PDF
                                </Button>
                            </div>
                        </Card>
                    ))
                ) : (
                    <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
                        <svg className="mx-auto h-12 w-12 text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <h3 className="text-lg font-medium text-gray-900">Aucune ordonnance</h3>
                        <p className="mt-1">Vous n'avez pas encore d'ordonnances ou aucune ne correspond à votre recherche.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PatientOrdonnances;
