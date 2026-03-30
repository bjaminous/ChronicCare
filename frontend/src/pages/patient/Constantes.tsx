import React, { useState, useEffect } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import api from '../../services/api';
import { Constante } from '../../types/constante.types';

const Constantes: React.FC = () => {
    const [constantes, setConstantes] = useState<Constante[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        systolicBP: '',
        diastolicBP: '',
        heartRate: '',
        bloodGlucose: '',
        weight: '',
        temperature: '',
        oxygenSaturation: '',
        notes: '',
    });

    const fetchConstantes = async () => {
        try {
            const response = await api.get('/patients/constantes', { params: { limit: 20 } });
            setConstantes(response.data);
        } catch (err) {
            console.error('Error fetching constantes:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchConstantes();
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        const dataToSend = Object.fromEntries(
            Object.entries(formData)
                .filter(([_, v]) => v !== '')
                .map(([k, v]) => [k, k === 'notes' ? v : parseFloat(v)])
        );

        try {
            await api.post('/patients/constantes', dataToSend);
            setIsModalOpen(false);
            setFormData({
                systolicBP: '',
                diastolicBP: '',
                heartRate: '',
                bloodGlucose: '',
                weight: '',
                temperature: '',
                oxygenSaturation: '',
                notes: '',
            });
            fetchConstantes();
        } catch (err: any) {
            setError(err.response?.data?.error || 'Erreur lors de l\'ajout des mesures');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Mes Constantes</h1>
                    <p className="text-gray-600 dark:text-slate-400 mt-1">Gérez vos relevés de santé quotidiens.</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 w-full sm:w-auto justify-center rounded-xl shadow-lg shadow-primary-100 dark:shadow-none">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Nouvelles mesures
                </Button>
            </div>

            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-100 dark:border-slate-800">
                                <th className="px-4 py-4 text-sm font-semibold text-gray-600 dark:text-slate-400">Date & Heure</th>
                                <th className="px-4 py-4 text-sm font-semibold text-gray-600 dark:text-slate-400">Tension (SYS/DIA)</th>
                                <th className="px-4 py-4 text-sm font-semibold text-gray-600 dark:text-slate-400">Rythme (BPM)</th>
                                <th className="px-4 py-4 text-sm font-semibold text-gray-600 dark:text-slate-400">Glycémie</th>
                                <th className="px-4 py-4 text-sm font-semibold text-gray-600 dark:text-slate-400">Poids</th>
                                <th className="px-4 py-4 text-sm font-semibold text-gray-600 dark:text-slate-400">O2 / Temp</th>
                                <th className="px-4 py-4 text-sm font-semibold text-gray-600 dark:text-slate-400">Note</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                Array(5).fill(0).map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan={7} className="px-4 py-4 h-12 bg-gray-50 dark:bg-slate-800/50 rounded-lg"></td>
                                    </tr>
                                ))
                            ) : constantes.length > 0 ? (
                                constantes.map((c) => (
                                    <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-4 py-4 text-sm">
                                            <p className="font-medium text-gray-900 dark:text-white">{new Date(c.measuredAt).toLocaleDateString()}</p>
                                            <p className="text-gray-500 dark:text-slate-500 text-xs">{new Date(c.measuredAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                        </td>
                                        <td className="px-4 py-4 text-sm font-medium dark:text-slate-300">
                                            {(c.systolicBP || c.diastolicBP) ? `${c.systolicBP || '--'}/${c.diastolicBP || '--'}` : '-'}
                                        </td>
                                        <td className="px-4 py-4 text-sm dark:text-slate-400">{c.heartRate ? `${c.heartRate} BPM` : '-'}</td>
                                        <td className="px-4 py-4 text-sm dark:text-slate-400">{c.bloodGlucose ? `${c.bloodGlucose} mg/dL` : '-'}</td>
                                        <td className="px-4 py-4 text-sm dark:text-slate-400">{c.weight ? `${c.weight} kg` : '-'}</td>
                                        <td className="px-4 py-4 text-sm dark:text-slate-400">
                                            <p>{c.oxygenSaturation ? `${c.oxygenSaturation}% O2` : ''}</p>
                                            <p className="text-xs text-gray-500 dark:text-slate-500">{c.temperature ? `${c.temperature}°C` : ''}</p>
                                        </td>
                                        <td className="px-4 py-4 text-sm text-gray-500 dark:text-slate-500 truncate max-w-[150px]">{c.notes || '-'}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="px-4 py-12 text-center text-gray-500 dark:text-slate-500">
                                        Aucune mesure enregistrée pour le moment.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Entry Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Nouvelles Mesures"
                size="lg"
                footer={
                    <>
                        <Button variant="outline" onClick={() => setIsModalOpen(false)}>Annuler</Button>
                        <Button type="submit" form="constantes-form" isLoading={isSubmitting}>Enregistrer</Button>
                    </>
                }
            >
                <form id="constantes-form" onSubmit={handleSubmit} className="space-y-6">
                    {error && <p className="text-danger-600 text-sm font-medium">{error}</p>}

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Tension Systolique (SYS)"
                            name="systolicBP"
                            type="number"
                            placeholder="120"
                            value={formData.systolicBP}
                            onChange={handleInputChange}
                        />
                        <Input
                            label="Tension Diastolique (DIA)"
                            name="diastolicBP"
                            type="number"
                            placeholder="80"
                            value={formData.diastolicBP}
                            onChange={handleInputChange}
                        />
                        <Input
                            label="Rythme Cardiaque (BPM)"
                            name="heartRate"
                            type="number"
                            placeholder="75"
                            value={formData.heartRate}
                            onChange={handleInputChange}
                        />
                        <Input
                            label="Glycémie (mg/dL)"
                            name="bloodGlucose"
                            type="number"
                            step="0.1"
                            placeholder="100"
                            value={formData.bloodGlucose}
                            onChange={handleInputChange}
                        />
                        <Input
                            label="Poids (kg)"
                            name="weight"
                            type="number"
                            step="0.1"
                            placeholder="70"
                            value={formData.weight}
                            onChange={handleInputChange}
                        />
                        <Input
                            label="Température (°C)"
                            name="temperature"
                            type="number"
                            step="0.1"
                            placeholder="37"
                            value={formData.temperature}
                            onChange={handleInputChange}
                        />
                        <Input
                            label="Saturation Oxygène (%)"
                            name="oxygenSaturation"
                            type="number"
                            placeholder="98"
                            value={formData.oxygenSaturation}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="label dark:text-slate-300">Notes / Observations</label>
                        <textarea
                            name="notes"
                            className="input min-h-[100px] dark:bg-slate-900 dark:border-slate-700 dark:text-white"
                            placeholder="Comment vous sentez-vous ?"
                            value={formData.notes}
                            onChange={handleInputChange}
                        ></textarea>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Constantes;
