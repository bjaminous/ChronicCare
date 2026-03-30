import React, { useEffect, useState } from 'react';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const PatientsList: React.FC = () => {
    const [patients, setPatients] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                setError(null);
                const response = await api.get('/medecins/patients');
                setPatients(response.data);
            } catch (err: any) {
                console.error('Error fetching patients:', err);
                setError('Impossible de charger la liste des patients. Veuillez réessayer plus tard.');
            } finally {
                setLoading(false);
            }
        };
        fetchPatients();
    }, []);

    const filteredPatients = patients.filter(p =>
        `${p.user.firstName} ${p.user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Ma Patientèle</h1>
                    <p className="text-gray-600 dark:text-slate-400 mt-1">Liste des patients dont vous assurez le suivi.</p>
                </div>
                <div className="w-full md:w-72">
                    <Input
                        placeholder="Rechercher un patient..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="rounded-full bg-white dark:bg-slate-900 shadow-sm border-gray-200 dark:border-slate-700 focus:border-primary-500"
                    />
                </div>
            </div>

            {error && (
                <div className="bg-danger-50 dark:bg-danger-950/20 border border-danger-200 dark:border-danger-800 text-danger-700 dark:text-danger-400 px-6 py-4 rounded-2xl flex items-center gap-3">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    Array(6).fill(0).map((_, i) => <Card key={i} className="h-64 animate-pulse bg-gray-50 dark:bg-slate-800/50 border-none"></Card>)
                ) : filteredPatients.length > 0 ? (
                    filteredPatients.map((patient) => (
                        <Card key={patient.id} className="group hover:border-primary-300 transition-all hover:shadow-lg relative overflow-hidden flex flex-col h-full">
                            {/* Alert Ribbon if active alerts exist */}
                            {patient.alertes?.length > 0 && (
                                <div className="absolute top-0 right-0">
                                    <div className="bg-danger-500 text-white text-[10px] font-black px-3 py-1 rounded-bl-xl shadow-sm animate-pulse">
                                        {patient.alertes.length} ALERTE{patient.alertes.length > 1 ? 'S' : ''}
                                    </div>
                                </div>
                            )}

                            <div className="flex items-start gap-4 mb-6">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/40 dark:to-primary-900/20 flex items-center justify-center text-primary-700 dark:text-primary-400 font-black text-2xl border border-primary-100 dark:border-primary-800">
                                    {patient.user.firstName[0]}{patient.user.lastName[0]}
                                </div>
                                <div className="pt-1">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors line-clamp-1">
                                        {patient.user.firstName} {patient.user.lastName}
                                    </h3>
                                    <p className="text-[10px] text-gray-500 dark:text-slate-500 uppercase tracking-widest font-black mt-0.5">
                                        {patient.bloodType || 'NR'} • {patient.chronicDiseases || 'SANS AFFECTION'}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3 mb-8 flex-grow">
                                <div className="flex justify-between items-center text-sm py-2 border-b border-gray-50 dark:border-slate-800">
                                    <span className="text-gray-400 dark:text-slate-500">Date de naissance</span>
                                    <span className="text-gray-700 dark:text-slate-300 font-semibold">{new Date(patient.dateOfBirth).toLocaleDateString()}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm py-2 border-b border-gray-50 dark:border-slate-800">
                                    <span className="text-gray-400 dark:text-slate-500">Dernière mesure</span>
                                    <span className="text-gray-700 dark:text-slate-300 font-semibold">
                                        {patient.constantes?.length > 0
                                            ? new Date(patient.constantes[0].measuredAt).toLocaleDateString()
                                            : 'Aucune donnée'}
                                    </span>
                                </div>
                                {patient.constantes?.length > 0 && (
                                    <div className="flex items-center gap-2 mt-4 p-2 bg-gray-50 dark:bg-slate-800/50 rounded-xl border border-gray-100 dark:border-slate-800">
                                        <div className="flex-1 text-center">
                                            <p className="text-[10px] text-gray-400 dark:text-slate-500 uppercase font-bold">Tension</p>
                                            <p className="text-xs font-black text-gray-700 dark:text-slate-200">
                                                {patient.constantes[0].systolicBP || '--'}/{patient.constantes[0].diastolicBP || '--'}
                                            </p>
                                        </div>
                                        <div className="w-px h-6 bg-gray-200 dark:bg-slate-700"></div>
                                        <div className="flex-1 text-center">
                                            <p className="text-[10px] text-gray-400 dark:text-slate-500 uppercase font-bold">Pouls</p>
                                            <p className="text-xs font-black text-gray-700 dark:text-slate-200">{patient.constantes[0].heartRate || '--'} bpm</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-3 mt-auto pt-4">
                                <Link to={`/medecin/patients/${patient.id}`} className="flex-1">
                                    <Button variant="outline" size="sm" className="w-full rounded-xl h-10 text-xs font-bold">
                                        Dossier
                                    </Button>
                                </Link>
                                <Link to={`/medecin/patients/${patient.id}/consulter`} className="flex-1">
                                    <Button size="sm" className="w-full rounded-xl h-10 text-xs font-bold shadow-sm shadow-primary-200 dark:shadow-none">
                                        Consulter
                                    </Button>
                                </Link>
                            </div>
                        </Card>
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-gray-200 dark:border-slate-800">
                        <div className="w-20 h-20 bg-gray-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300 dark:text-slate-700">
                            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <p className="text-gray-400 dark:text-slate-500 font-medium">Aucun patient trouvé dans votre liste.</p>
                        <p className="text-gray-300 dark:text-slate-600 text-sm mt-1">Essayez de modifier vos critères de recherche.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PatientsList;
