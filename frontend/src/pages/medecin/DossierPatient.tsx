import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LineChart from '../../components/charts/LineChart';

const DossierPatient: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [patient, setPatient] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPatientDetail = async () => {
            try {
                const response = await api.get(`/medecins/patients/${id}`);
                setPatient(response.data);
            } catch (err: any) {
                console.error('Error fetching patient detail:', err);
                setError('Impossible de charger le dossier du patient.');
            } finally {
                setLoading(false);
            }
        };
        fetchPatientDetail();
    }, [id]);

    if (loading) return <div className="animate-pulse p-8 space-y-6"><div className="h-12 bg-gray-200 rounded w-1/4"></div><div className="grid grid-cols-3 gap-6"><div className="h-48 bg-gray-200 rounded col-span-2"></div><div className="h-48 bg-gray-200 rounded"></div></div></div>;
    if (error) return <div className="p-8 text-center text-danger-600 font-bold">{error}</div>;
    if (!patient) return null;

    const chartData = [...patient.constantes].reverse().map(c => ({
        ...c,
        date: new Date(c.measuredAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
    }));

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" onClick={() => navigate('/medecin/patients')} className="p-2">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{patient.user.firstName} {patient.user.lastName}</h1>
                        <p className="text-gray-500">Dossier Médical • Patient #{patient.id}</p>
                    </div>
                </div>
                <Button onClick={() => navigate(`/medecin/patients/${id}/consulter`)} className="px-8 rounded-full shadow-lg shadow-primary-200">
                    Lancer une Consultation
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Charts and History */}
                <div className="lg:col-span-2 space-y-8">
                    <Card header="Évolution des Constantes">
                        <div className="h-[400px]">
                            {chartData.length > 0 ? (
                                <LineChart
                                    data={chartData}
                                    xAxisKey="date"
                                    lines={[
                                        { key: 'systolicBP', color: '#16a34a', name: 'SYS' },
                                        { key: 'diastolicBP', color: '#14b8a6', name: 'DIA' },
                                        { key: 'heartRate', color: '#6366f1', name: 'BPM' }
                                    ]}
                                    yAxisLabel="Valeurs"
                                />
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-400">
                                    Aucune donnée historique à afficher.
                                </div>
                            )}
                        </div>
                    </Card>

                    <Card header="Historique des Alertes">
                        <div className="space-y-4">
                            {patient.alertes?.length > 0 ? (
                                patient.alertes.map((alerte: any) => (
                                    <div key={alerte.id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors">
                                        <div className={`w-2 h-10 rounded-full ${alerte.severity === 'CRITICAL' ? 'bg-danger-500' : 'bg-orange-500'}`}></div>
                                        <div className="flex-grow">
                                            <p className="font-bold text-gray-800">{alerte.message}</p>
                                            <p className="text-xs text-gray-400">{new Date(alerte.createdAt).toLocaleString()}</p>
                                        </div>
                                        {alerte.isResolved && (
                                            <span className="text-[10px] bg-success-50 text-success-700 px-2 py-1 rounded-full font-bold uppercase">Résolue</span>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <p className="text-center py-8 text-gray-400">Aucune alerte enregistrée.</p>
                            )}
                        </div>
                    </Card>
                </div>

                {/* Right Column: Info and Appointments */}
                <div className="space-y-8">
                    <Card header="Informations Personnelles">
                        <div className="space-y-4">
                            <div className="flex justify-between py-2 border-b border-gray-50">
                                <span className="text-gray-400 text-sm">Groupe Sanguin</span>
                                <span className="text-gray-800 font-bold">{patient.bloodType || 'NR'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-50">
                                <span className="text-gray-400 text-sm">Affinctions</span>
                                <span className="text-gray-800 font-bold text-right">{patient.chronicDiseases || 'Aucune'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-50">
                                <span className="text-gray-400 text-sm">Allergies</span>
                                <span className="text-gray-800 font-bold text-right">{patient.allergies || 'Aucune'}</span>
                            </div>
                            <div className="mt-4">
                                <p className="text-xs text-gray-400 font-bold uppercase mb-2">Contact d'urgence</p>
                                <p className="text-sm font-medium text-gray-700 italic">{patient.emergencyContact || 'Non renseigné'}</p>
                            </div>
                        </div>
                    </Card>

                    <Card header="Prochains Rendez-vous">
                        <div className="space-y-4">
                            {patient.rendezVous?.length > 0 ? (
                                patient.rendezVous.map((rdv: any) => (
                                    <div key={rdv.id} className="p-3 bg-gray-50 rounded-xl">
                                        <p className="text-sm font-bold text-gray-800">{new Date(rdv.dateTime).toLocaleString()}</p>
                                        <p className="text-xs text-gray-500 uppercase font-bold mt-1">{rdv.status}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center py-8 text-gray-400 italic">Aucun RDV prévu.</p>
                            )}
                            <Button variant="outline" size="sm" className="w-full">Programmer un RDV</Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default DossierPatient;
