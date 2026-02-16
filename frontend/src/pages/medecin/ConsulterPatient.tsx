import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

const ConsulterPatient: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [patient, setPatient] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [notes, setNotes] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const fetchPatient = async () => {
            try {
                const response = await api.get(`/medecins/patients/${id}`);
                setPatient(response.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchPatient();
    }, [id]);

    const handleSaveConsultation = async () => {
        setIsSaving(true);
        try {
            // Note: In a real app, we'd have a consultation API. 
            // For now, let's just simulate or use a generic update if needed.
            // Placeholder for consultation logic
            console.log('Saving consultation notes:', notes);
            setTimeout(() => {
                navigate(`/medecin/patients/${id}`);
            }, 1000);
        } catch (err) {
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    };

    if (loading) return <div className="animate-pulse p-8 bg-gray-50 h-screen"></div>;
    if (!patient) return null;

    const lastConstantes = patient.constantes?.[0];

    return (
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Button variant="ghost" onClick={() => navigate(`/medecin/patients/${id}`)} className="p-2 -ml-2">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                </Button>
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Consultation : {patient.user.firstName} {patient.user.lastName}</h1>
                    <p className="text-sm text-gray-500">Session ouverte le {new Date().toLocaleDateString()}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card header="Résumé des Constantes" className="md:col-span-1">
                    {lastConstantes ? (
                        <div className="space-y-6">
                            <div className="text-center p-4 bg-primary-50 rounded-2xl">
                                <p className="text-[10px] text-primary-400 font-bold uppercase tracking-widest">Tension Artérielle</p>
                                <h3 className="text-2xl font-black text-primary-700">{lastConstantes.systolicBP}/{lastConstantes.diastolicBP} <span className="text-sm font-medium opacity-60">mmHg</span></h3>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="text-center p-3 bg-gray-50 rounded-xl">
                                    <p className="text-[9px] text-gray-400 font-black uppercase">Pouls</p>
                                    <p className="font-bold text-gray-700">{lastConstantes.heartRate} <span className="text-[9px]">BPM</span></p>
                                </div>
                                <div className="text-center p-3 bg-gray-50 rounded-xl">
                                    <p className="text-[9px] text-gray-400 font-black uppercase">Glycémie</p>
                                    <p className="font-bold text-gray-700">{lastConstantes.bloodGlucose} <span className="text-[9px]">mg/dL</span></p>
                                </div>
                                <div className="text-center p-3 bg-gray-50 rounded-xl">
                                    <p className="text-[9px] text-gray-400 font-black uppercase">Poids</p>
                                    <p className="font-bold text-gray-700">{lastConstantes.weight} <span className="text-[9px]">kg</span></p>
                                </div>
                                <div className="text-center p-3 bg-gray-50 rounded-xl">
                                    <p className="text-[9px] text-gray-400 font-black uppercase">O2</p>
                                    <p className="font-bold text-gray-700">{lastConstantes.oxygenSaturation}<span className="text-[9px]">%</span></p>
                                </div>
                            </div>
                            <p className="text-[10px] text-center text-gray-400 mt-4 italic italic">Dernière mesure : {new Date(lastConstantes.measuredAt).toLocaleString()}</p>
                        </div>
                    ) : (
                        <p className="text-center py-10 text-gray-400 italic italic">Aucune donnée récente.</p>
                    )}
                </Card>

                <div className="md:col-span-2 space-y-6">
                    <Card header="Notes de Consultation">
                        <textarea
                            className="w-full h-64 p-4 rounded-2xl border-gray-100 focus:ring-primary-500 focus:border-primary-500 bg-gray-50/50 resize-none transition-all placeholder:text-gray-300"
                            placeholder="Saisissez vos observations cliniques, diagnostics ou modifications de traitement ici..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        ></textarea>

                        <div className="flex justify-end gap-4 mt-6">
                            <Button variant="ghost" onClick={() => navigate(`/medecin/patients/${id}`)}>
                                Annuler
                            </Button>
                            <Button
                                onClick={handleSaveConsultation}
                                isLoading={isSaving}
                                className="px-10 rounded-full shadow-lg shadow-primary-200"
                            >
                                Terminer la Consultation
                            </Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ConsulterPatient;
