import React, { useEffect, useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Video, MapPin } from 'lucide-react';
import VideoConsultation from '../../components/video/VideoConsultation';

const Agenda: React.FC = () => {
    const [appointments, setAppointments] = useState<any[]>([]);
    const [disponibilites, setDisponibilites] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newSlot, setNewSlot] = useState({ date: '', time: '' });
    const [isSaving, setIsSaving] = useState(false);
    const [activeCall, setActiveCall] = useState<{ id: string; name: string } | null>(null);

    useEffect(() => {
        fetchAgenda();
        fetchDisponibilites();
    }, []);

    const fetchAgenda = async () => {
        setLoading(true);
        try {
            const response = await api.get('/medecins/agenda');
            setAppointments(response.data);
        } catch (err) {
            console.error('Error fetching agenda:', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchDisponibilites = async () => {
        try {
            const response = await api.get('/medecins/disponibilites');
            setDisponibilites(response.data);
        } catch (err) {
            console.error('Error fetching disponibilites:', err);
        }
    };

    const handleAddDisponibilite = async () => {
        if (!newSlot.date || !newSlot.time) {
            alert('Veuillez remplir tous les champs');
            return;
        }

        setIsSaving(true);
        try {
            const dateTime = `${newSlot.date}T${newSlot.time}:00`;
            await api.post('/medecins/disponibilites', { dateTime });
            setShowModal(false);
            setNewSlot({ date: '', time: '' });
            fetchDisponibilites();
        } catch (err) {
            console.error('Error adding disponibilite:', err);
            alert('Erreur lors de l\'ajout de la disponibilité');
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeleteDisponibilite = async (id: number) => {
        if (!window.confirm('Voulez-vous supprimer ce créneau de disponibilité ?')) return;
        try {
            await api.delete(`/medecins/disponibilites/${id}`);
            setDisponibilites(prev => prev.filter(d => d.id !== id));
        } catch (err) {
            console.error('Error deleting disponibilite:', err);
        }
    };

    const handleStatusUpdate = async (id: number, status: string) => {
        try {
            await api.put(`/medecins/rendez-vous/${id}`, { status });
            // Refresh local state or refetch
            setAppointments(prev => prev.map(rdv => rdv.id === id ? { ...rdv, status } : rdv));
        } catch (err) {
            console.error('Error updating status:', err);
            alert('Erreur lors de la mise à jour du rendez-vous.');
        }
    };

    // Simple day grouping
    const groupedAppointments = appointments.reduce((acc: any, curr: any) => {
        const date = new Date(curr.dateTime).toLocaleDateString();
        if (!acc[date]) acc[date] = [];
        acc[date].push(curr);
        return acc;
    }, {});

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Agenda Médical</h1>
                    <p className="text-gray-600 dark:text-slate-400 mt-1">Gérez vos consultations et votre disponibilité.</p>
                </div>
                <Button className="flex items-center gap-2" onClick={() => setShowModal(true)}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Nouvelle Disponibilité
                </Button>
            </div>

            <div className="space-y-12">
                {loading ? (
                    Array(3).fill(0).map((_, i) => <Card key={i} className="h-64 animate-pulse bg-gray-50 dark:bg-slate-800/50"></Card>)
                ) : Object.keys(groupedAppointments).length > 0 ? (
                    Object.entries(groupedAppointments).map(([date, items]: [string, any]) => (
                        <div key={date} className="space-y-4">
                            <h2 className="text-lg font-black text-gray-800 dark:text-slate-200 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-800">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v12a2 2 0 002 2z" />
                                    </svg>
                                </span>
                                {new Date(items[0].dateTime).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {items.map((rdv: any) => (
                                    <Card key={rdv.id} className="border-t-4 border-t-primary-500 overflow-hidden relative dark:bg-slate-900 dark:border-slate-800">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-xs font-black rounded-full">
                                                {new Date(rdv.dateTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                            <span className="text-[10px] uppercase font-bold text-gray-300 dark:text-slate-600">{rdv.status}</span>
                                        </div>

                                        <h3 className="text-md font-bold text-gray-900 dark:text-white">{rdv.patient?.user?.firstName} {rdv.patient?.user?.lastName}</h3>
                                        <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">{rdv.reason || 'Consultation de suivi'}</p>

                                        <div className="mt-3 flex items-center gap-2">
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${rdv.type === 'VISIO' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800' : 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800'}`}>
                                                {rdv.type === 'VISIO' ? <><Video size={10} /> Visio</> : <><MapPin size={10} /> Présentiel</>}
                                            </span>
                                        </div>

                                        <div className="mt-4 flex gap-2">
                                            <Link to={`/medecin/patients/${rdv.patientId}`} className="flex-1">
                                                <Button variant="outline" size="sm" className="w-full text-[11px]">Détails</Button>
                                            </Link>
                                            {rdv.status === 'SCHEDULED' ? (
                                                <>
                                                    {rdv.type === 'VISIO' && (
                                                        <Button 
                                                            variant="primary" 
                                                            size="sm" 
                                                            className="flex-1 text-[11px] bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100 dark:shadow-none flex items-center justify-center gap-1"
                                                            onClick={() => setActiveCall({ id: rdv.id.toString(), name: `${rdv.patient?.user?.firstName} ${rdv.patient?.user?.lastName}` })}
                                                        >
                                                            <Video size={12} /> Démarrer
                                                        </Button>
                                                    )}
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="flex-1 text-[11px]"
                                                        onClick={() => handleStatusUpdate(rdv.id, 'CONFIRMED')}
                                                    >
                                                        Confirmer
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="flex-1 text-[11px] text-danger-600 dark:text-danger-400 hover:bg-danger-50 dark:hover:bg-danger-950/20"
                                                        onClick={() => handleStatusUpdate(rdv.id, 'CANCELLED')}
                                                    >
                                                        Annuler
                                                    </Button>
                                                </>
                                            ) : (
                                                <div className="flex-1 text-center py-1.5 bg-gray-50 dark:bg-slate-800 rounded-lg text-[10px] font-bold text-gray-400 dark:text-slate-500 border border-gray-100 dark:border-slate-700 italic">
                                                    Action impossible ({rdv.status})
                                                </div>
                                            )}
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-20 text-center bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800">
                        <p className="text-gray-400 dark:text-slate-500">Aucun rendez-vous à venir.</p>
                    </div>
                )}
            </div>

            {/* Disponibilités Section */}
            <div className="mt-12 space-y-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Vos Créneaux Libres</h2>
                {disponibilites.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {disponibilites.map(dispo => (
                            <div key={dispo.id} className="bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800 rounded-2xl p-4 relative group">
                                <p className="text-xs font-bold text-primary-700 dark:text-primary-400">
                                    {new Date(dispo.dateTime).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                                </p>
                                <p className="text-lg font-black text-primary-900 dark:text-primary-200 mt-1">
                                    {new Date(dispo.dateTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                                </p>
                                <button
                                    onClick={() => handleDeleteDisponibilite(dispo.id)}
                                    className="absolute -top-2 -right-2 w-6 h-6 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-full flex items-center justify-center text-gray-400 dark:text-slate-500 hover:text-danger-500 dark:hover:text-danger-400 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-8 text-center bg-gray-50 dark:bg-slate-800/50 rounded-3xl border border-dashed border-gray-200 dark:border-slate-800">
                        <p className="text-sm text-gray-500 dark:text-slate-400">Aucune disponibilité configurée. Ajoutez-en pour permettre aux patients de prendre rendez-vous.</p>
                    </div>
                )}
            </div>

            {/* Modal for New Availability */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200 border border-gray-100 dark:border-slate-800">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Ajouter une disponibilité</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-slate-300 mb-2">Date</label>
                                <input
                                    type="date"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 dark:focus:ring-primary-900/50 outline-none transition-all"
                                    value={newSlot.date}
                                    onChange={e => setNewSlot(prev => ({ ...prev, date: e.target.value }))}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-slate-300 mb-2">Heure</label>
                                <input
                                    type="time"
                                    step="1800"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 dark:focus:ring-primary-900/50 outline-none transition-all"
                                    value={newSlot.time}
                                    onChange={e => setNewSlot(prev => ({ ...prev, time: e.target.value }))}
                                />
                            </div>
                            <div className="flex gap-4 mt-8">
                                <Button variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Annuler</Button>
                                <Button className="flex-1" onClick={handleAddDisponibilite} isLoading={isSaving}>Enregistrer</Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {activeCall && (
                <VideoConsultation 
                    rdvId={activeCall.id} 
                    patientName={activeCall.name} 
                    onClose={() => setActiveCall(null)} 
                />
            )}
        </div>
    );
};

export default Agenda;
