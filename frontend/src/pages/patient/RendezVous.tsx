import React, { useState, useEffect } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { rendezVousService } from '../../services/rendezVousService';
import { RendezVous, RendezVousStatus } from '../../types/constante.types';
import Modal from '../../components/common/Modal';

const RendezVousPage: React.FC = () => {
    const [appointments, setAppointments] = useState<RendezVous[]>([]);
    const [loading, setLoading] = useState(true);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [isCanceling, setIsCanceling] = useState<number | null>(null);
    const [bookingData, setBookingData] = useState({
        slotId: '',
        reason: ''
    });
    const [availableSlots, setAvailableSlots] = useState<any[]>([]);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const data = await rendezVousService.getPatientRendezVous();
            setAppointments(data);
        } catch (err) {
            console.error('Error fetching appointments:', err);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchAppointments();
        fetchSlots();
    }, []);

    const fetchSlots = async () => {
        try {
            const slots = await rendezVousService.getAvailableSlots();
            setAvailableSlots(slots);
        } catch (err) {
            console.error('Error fetching slots:', err);
        }
    };

    const handleCancel = async (id: number) => {
        if (!window.confirm('Êtes-vous sûr de vouloir annuler ce rendez-vous ?')) return;
        setIsCanceling(id);
        try {
            await rendezVousService.cancelRendezVous(id);
            await fetchAppointments();
        } catch (err) {
            console.error('Error canceling appointment:', err);
            alert('Erreur lors de l\'annulation');
        } finally {
            setIsCanceling(null);
        }
    };

    const handleBook = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!bookingData.slotId) {
            alert('Veuillez sélectionner un créneau');
            return;
        }
        try {
            await rendezVousService.bookSlot(parseInt(bookingData.slotId), bookingData.reason);
            setIsBookingModalOpen(false);
            setBookingData({ slotId: '', reason: '' });
            fetchAppointments();
            fetchSlots();
        } catch (err) {
            console.error('Error booking appointment:', err);
            alert('Erreur lors de la réservation');
        }
    };

    return (
        <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Mes Rendez-vous</h1>
                    <p className="text-gray-600 mt-1">Consultez et gérez vos prochaines consultations.</p>
                </div>
                <Button onClick={() => setIsBookingModalOpen(true)} className="flex items-center gap-2 w-full sm:w-auto justify-center rounded-xl shadow-lg shadow-primary-100">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v12a2 2 0 002 2z" />
                    </svg>
                    Prendre rendez-vous
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {loading ? (
                    Array(4).fill(0).map((_, i) => <Card key={i} className="h-32 animate-pulse bg-gray-50"><div /></Card>)
                ) : appointments.length > 0 ? (
                    appointments.map((rdv) => (
                        <Card key={rdv.id} className="relative overflow-hidden group">
                            <div className={`absolute top-0 right-0 px-3 py-1 text-[10px] font-bold uppercase ${rdv.status === 'SCHEDULED' ? 'bg-primary-100 text-primary-700' :
                                rdv.status === 'COMPLETED' ? 'bg-gray-100 text-gray-600' :
                                    'bg-gray-100 text-gray-500'
                                }`}>
                                {rdv.status}
                            </div>

                            <div className="flex gap-6 items-start">
                                <div className="bg-gray-50 rounded-2xl p-4 flex flex-col items-center justify-center min-w-[80px] border border-gray-100 group-hover:bg-primary-50 transition-colors">
                                    <span className="text-2xl font-bold text-gray-800 group-hover:text-primary-700">{new Date(rdv.dateTime).toLocaleDateString('fr-FR', { day: '2-digit' })}</span>
                                    <span className="text-xs uppercase font-medium text-gray-500 group-hover:text-primary-600">{new Date(rdv.dateTime).toLocaleDateString('fr-FR', { month: 'short' })}</span>
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-lg font-bold text-gray-900">Dr. {rdv.medecin?.user?.firstName} {rdv.medecin?.user?.lastName}</h3>
                                    <div className="flex flex-col gap-1">
                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            {new Date(rdv.dateTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} ({rdv.duration} min)
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                                            <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                            </svg>
                                            Hôpital Saint-Joseph (A7)
                                        </div>
                                    </div>
                                    {rdv.reason && <p className="text-xs text-gray-400 mt-2 italic">Motif : {rdv.reason}</p>}
                                </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-gray-50 flex gap-2">
                                <Button variant="outline" size="sm" className="flex-1">Déplacer</Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="flex-1 text-danger-600"
                                    onClick={() => handleCancel(rdv.id)}
                                    isLoading={isCanceling === rdv.id}
                                    disabled={rdv.status === RendezVousStatus.CANCELLED}
                                >
                                    {rdv.status === RendezVousStatus.CANCELLED ? 'Annulé' : 'Annuler'}
                                </Button>
                            </div>
                        </Card>
                    ))
                ) : (
                    <div className="col-span-1 md:col-span-2 py-20 bg-white rounded-xl border-2 border-dashed border-gray-100 text-center">
                        <svg className="w-16 h-16 mx-auto mb-4 text-gray-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="text-gray-400">Vous n'avez pas de rendez-vous programmé.</p>
                        <Button variant="secondary" size="sm" className="mt-4">Prendre mon premier RDV</Button>
                    </div>
                )}
            </div>
            {/* Booking Modal */}
            <Modal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                title="Prendre un rendez-vous"
                footer={
                    <>
                        <Button variant="outline" onClick={() => setIsBookingModalOpen(false)}>Annuler</Button>
                        <Button type="submit" form="booking-form">Confirmer</Button>
                    </>
                }
            >
                <form id="booking-form" onSubmit={handleBook} className="space-y-4">
                    <div className="space-y-1">
                        <label className="label">Créneaux disponibles auprès de votre médecin</label>
                        <select
                            className="input"
                            value={bookingData.slotId}
                            onChange={(e) => setBookingData({ ...bookingData, slotId: e.target.value })}
                            required
                        >
                            <option value="">Sélectionner un horaire</option>
                            {availableSlots.length > 0 ? (
                                availableSlots.map(slot => (
                                    <option key={slot.id} value={slot.id}>
                                        {new Date(slot.dateTime).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })} à {new Date(slot.dateTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                                    </option>
                                ))
                            ) : (
                                <option disabled>Aucun créneau disponible pour le moment</option>
                            )}
                        </select>
                        <p className="text-[10px] text-gray-400 mt-1 italic">
                            {availableSlots.length === 0 && "Demandez à votre médecin d'ajouter des disponibilités."}
                        </p>
                    </div>

                    <div className="space-y-1">
                        <label className="label">Motif (Optionnel)</label>
                        <textarea
                            className="input min-h-[80px]"
                            value={bookingData.reason}
                            onChange={(e) => setBookingData({ ...bookingData, reason: e.target.value })}
                            placeholder="Raison du rendez-vous..."
                        />
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default RendezVousPage;
