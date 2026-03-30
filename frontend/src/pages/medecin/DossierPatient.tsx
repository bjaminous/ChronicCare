import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { ordonnanceService } from '../../services/ordonnance.service';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import LineChart from '../../components/charts/LineChart';

const DossierPatient: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [patient, setPatient] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Ordonnance state
    const [isOrdonnanceModalOpen, setIsOrdonnanceModalOpen] = useState(false);
    const [medicaments, setMedicaments] = useState([{ nom: '', posologie: '', duree: '' }]);
    const [instructions, setInstructions] = useState('');
    const [submitting, setSubmitting] = useState(false);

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

    if (loading) return <div className="animate-pulse p-8 space-y-6"><div className="h-12 bg-gray-200 dark:bg-slate-800 rounded w-1/4"></div><div className="grid grid-cols-3 gap-6"><div className="h-48 bg-gray-200 dark:bg-slate-800 rounded col-span-2"></div><div className="h-48 bg-gray-200 dark:bg-slate-800 rounded"></div></div></div>;
    if (error) return <div className="p-8 text-center text-danger-600 dark:text-danger-400 font-bold">{error}</div>;
    if (!patient) return null;

    const chartData = [...patient.constantes].reverse().map(c => ({
        ...c,
        date: new Date(c.measuredAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
    }));

    const handleAddMedicament = () => {
        setMedicaments([...medicaments, { nom: '', posologie: '', duree: '' }]);
    };

    const handleMedicamentChange = (index: number, field: string, value: string) => {
        const newMeds = [...medicaments];
        newMeds[index] = { ...newMeds[index], [field]: value };
        setMedicaments(newMeds);
    };

    const handleRemoveMedicament = (index: number) => {
        const newMeds = medicaments.filter((_, i) => i !== index);
        setMedicaments(newMeds);
    };

    const handleSubmitOrdonnance = async () => {
        const validMeds = medicaments.filter(m => m.nom.trim() !== '');
        if (validMeds.length === 0) {
            alert("Veuillez ajouter au moins un médicament avec un nom valide.");
            return;
        }

        try {
            setSubmitting(true);
            await ordonnanceService.createOrdonnance({
                patientId: Number(id),
                medicaments: validMeds,
                instructions
            });
            setIsOrdonnanceModalOpen(false);
            setMedicaments([{ nom: '', posologie: '', duree: '' }]);
            setInstructions('');
            
            // Re-fetch patient details pour voir l'historique potentiellement
            const response = await api.get(`/medecins/patients/${id}`);
            setPatient(response.data);
            
            alert('Ordonnance créée avec succès');
        } catch (err) {
            console.error('Erreur lors de la création de l\'ordonnance', err);
            alert('Erreur lors de la création de l\'ordonnance. Assurez-vous d\'être correctement authentifié.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" onClick={() => navigate('/medecin/patients')} className="p-2 dark:hover:bg-slate-800">
                        <svg className="w-6 h-6 dark:text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{patient.user.firstName} {patient.user.lastName}</h1>
                        <p className="text-gray-500 dark:text-slate-400">Dossier Médical • Patient #{patient.id}</p>
                    </div>
                </div>
                <div className="flex gap-4 items-center">
                    <Button variant="outline" onClick={() => setIsOrdonnanceModalOpen(true)} className="px-6 rounded-full dark:border-slate-700 dark:text-white dark:hover:bg-slate-800">
                        Créer Ordonnance
                    </Button>
                    <Button onClick={() => navigate(`/medecin/patients/${id}/consulter`)} className="px-8 rounded-full shadow-lg shadow-primary-200 dark:shadow-none">
                        Lancer une Consultation
                    </Button>
                </div>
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
                                <div className="h-full flex items-center justify-center text-gray-400 dark:text-slate-600">
                                    Aucune donnée historique à afficher.
                                </div>
                            )}
                        </div>
                    </Card>

                    <Card header="Historique des Alertes">
                        <div className="space-y-4">
                            {patient.alertes?.length > 0 ? (
                                patient.alertes.map((alerte: any) => (
                                    <div key={alerte.id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-50 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
                                        <div className={`w-2 h-10 rounded-full ${alerte.severity === 'CRITICAL' ? 'bg-danger-500' : 'bg-orange-500'}`}></div>
                                        <div className="flex-grow">
                                            <p className="font-bold text-gray-800 dark:text-slate-200">{alerte.message}</p>
                                            <p className="text-xs text-gray-400 dark:text-slate-500">{new Date(alerte.createdAt).toLocaleString()}</p>
                                        </div>
                                        {alerte.isResolved && (
                                            <span className="text-[10px] bg-success-50 dark:bg-success-900/30 text-success-700 dark:text-success-400 px-2 py-1 rounded-full font-bold uppercase">Résolue</span>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <p className="text-center py-8 text-gray-400 dark:text-slate-600">Aucune alerte enregistrée.</p>
                            )}
                        </div>
                    </Card>
                </div>

                {/* Right Column: Info and Appointments */}
                <div className="space-y-8">
                    <Card header="Informations Personnelles">
                        <div className="space-y-4">
                            <div className="flex justify-between py-2 border-b border-gray-50 dark:border-slate-800">
                                <span className="text-gray-400 dark:text-slate-500 text-sm">Groupe Sanguin</span>
                                <span className="text-gray-800 dark:text-slate-200 font-bold">{patient.bloodType || 'NR'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-50 dark:border-slate-800">
                                <span className="text-gray-400 dark:text-slate-500 text-sm">Affinctions</span>
                                <span className="text-gray-800 dark:text-slate-200 font-bold text-right">{patient.chronicDiseases || 'Aucune'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-50 dark:border-slate-800">
                                <span className="text-gray-400 dark:text-slate-500 text-sm">Allergies</span>
                                <span className="text-gray-800 dark:text-slate-200 font-bold text-right">{patient.allergies || 'Aucune'}</span>
                            </div>
                            <div className="mt-4">
                                <p className="text-xs text-gray-400 dark:text-slate-500 font-bold uppercase mb-2">Contact d'urgence</p>
                                <p className="text-sm font-medium text-gray-700 dark:text-slate-300 italic">{patient.emergencyContact || 'Non renseigné'}</p>
                            </div>
                        </div>
                    </Card>

                    <Card header="Prochains Rendez-vous">
                        <div className="space-y-4">
                            {patient.rendezVous?.length > 0 ? (
                                patient.rendezVous.map((rdv: any) => (
                                    <div key={rdv.id} className="p-3 bg-gray-50 dark:bg-slate-800 rounded-xl">
                                        <p className="text-sm font-bold text-gray-800 dark:text-slate-200">{new Date(rdv.dateTime).toLocaleString()}</p>
                                        <p className="text-xs text-gray-500 dark:text-slate-500 uppercase font-bold mt-1">{rdv.status}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center py-8 text-gray-400 dark:text-slate-600 italic">Aucun RDV prévu.</p>
                            )}
                            <Button variant="outline" size="sm" className="w-full dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Programmer un RDV</Button>
                        </div>
                    </Card>
                </div>
            </div>

            <Modal
                isOpen={isOrdonnanceModalOpen}
                onClose={() => setIsOrdonnanceModalOpen(false)}
                title={`Nouvelle Ordonnance - ${patient.user.firstName} ${patient.user.lastName}`}
                size="lg"
                footer={
                    <div className="flex gap-4">
                        <Button variant="ghost" className="dark:hover:bg-slate-800 dark:text-slate-400" onClick={() => setIsOrdonnanceModalOpen(false)}>Annuler</Button>
                        <Button 
                            onClick={handleSubmitOrdonnance} 
                            disabled={submitting || medicaments.filter(m => m.nom.trim() !== '').length === 0}
                            className="bg-primary-600 dark:bg-primary-700"
                        >
                            {submitting ? 'Création...' : 'Créer et Sauvegarder'}
                        </Button>
                    </div>
                }
            >
                <div className="space-y-6">
                    <div className="space-y-4">
                        <h4 className="font-bold text-gray-700 dark:text-slate-300 border-b dark:border-slate-800 pb-2">Médicaments</h4>
                        {medicaments.map((med, index) => (
                            <div key={index} className="flex gap-3 items-start bg-gray-50 dark:bg-slate-800/50 p-4 rounded-xl border border-gray-100 dark:border-slate-800">
                                <div className="flex-1 space-y-3">
                                    <Input
                                        label="Nom du médicament"
                                        placeholder="ex: Paracétamol 1000mg"
                                        value={med.nom}
                                        onChange={(e) => handleMedicamentChange(index, 'nom', e.target.value)}
                                    />
                                    <div className="grid grid-cols-2 gap-3">
                                        <Input
                                            label="Posologie"
                                            placeholder="ex: 1 matin, midi, soir"
                                            value={med.posologie}
                                            onChange={(e) => handleMedicamentChange(index, 'posologie', e.target.value)}
                                        />
                                        <Input
                                            label="Durée"
                                            placeholder="ex: 5 jours"
                                            value={med.duree}
                                            onChange={(e) => handleMedicamentChange(index, 'duree', e.target.value)}
                                        />
                                    </div>
                                </div>
                                {medicaments.length > 1 && (
                                    <Button 
                                        variant="ghost" 
                                        className="mt-6 text-danger-500 hover:text-danger-700 hover:bg-danger-50 p-2"
                                        onClick={() => handleRemoveMedicament(index)}
                                    >
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </Button>
                                )}
                            </div>
                        ))}
                    </div>
                    
                    <Button variant="outline" size="sm" onClick={handleAddMedicament} className="w-full border-dashed border-2 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800">
                        + Ajouter un traitement
                    </Button>

                    <div className="pt-4 border-t dark:border-slate-800">
                        <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                            Instructions supplémentaires
                        </label>
                        <textarea
                            className="w-full rounded-xl border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white shadow-sm focus:border-primary-500 focus:ring-primary-500 min-h-[100px] p-3 border transition-all"
                            placeholder="Recommandations liées à l'ordonnance (ex: à prendre au cours des repas...)"
                            value={instructions}
                            onChange={(e) => setInstructions(e.target.value)}
                        />
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default DossierPatient;
