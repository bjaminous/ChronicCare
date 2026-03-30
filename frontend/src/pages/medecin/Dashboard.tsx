import React, { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import api from '../../services/api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Link } from 'react-router-dom';
import { Video } from 'lucide-react';
import VideoConsultation from '../../components/video/VideoConsultation';

const MedecinDashboard: React.FC = () => {
    const { user } = useAuth();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [activeCall, setActiveCall] = useState<{ id: string; name: string } | null>(null);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get('/medecins/dashboard');
                setData(response.data);
            } catch (err) {
                console.error('Error fetching dashboard:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboard();
    }, []);

    if (loading) return (
        <div className="animate-pulse space-y-6">
            <div className="h-12 bg-gray-200 dark:bg-slate-800 rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="h-32 bg-gray-200 dark:bg-slate-800 rounded"></div>
                <div className="h-32 bg-gray-200 dark:bg-slate-800 rounded"></div>
                <div className="h-32 bg-gray-200 dark:bg-slate-800 rounded"></div>
            </div>
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dr. {user?.lastName}</h1>
                    <p className="text-gray-600 dark:text-slate-400 mt-1">Plateforme de suivi de vos patients.</p>
                </div>
                <div className="bg-white dark:bg-slate-800 px-4 py-2 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm text-sm">
                    <span className="text-gray-500 dark:text-slate-400">Aujourd'hui: </span>
                    <span className="font-bold text-gray-800 dark:text-white">{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-primary-600 to-primary-700 text-white border-none">
                    <p className="text-primary-100 text-xs font-bold uppercase tracking-wider">Patients Suivis</p>
                    <div className="flex justify-between items-end mt-2">
                        <h3 className="text-4xl font-black">{data?.stats?.totalPatients || 0}</h3>
                        <div className="p-2 bg-white/20 rounded-lg">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                    </div>
                </Card>

                <Card className={`dark:bg-slate-900 dark:border-slate-800 ${(data?.stats?.urgentAlerts || 0) > 0 ? 'bg-danger-50 dark:bg-danger-950/20 border-danger-200 dark:border-danger-800' : ''}`}>
                    <p className="text-gray-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Alertes Urgentes</p>
                    <div className="flex justify-between items-end mt-2">
                        <h3 className={`text-4xl font-black ${(data?.stats?.urgentAlerts || 0) > 0 ? 'text-danger-600 dark:text-danger-400' : 'text-gray-800 dark:text-white'}`}>
                            {data?.stats?.urgentAlerts || 0}
                        </h3>
                        <div className={`p-2 rounded-lg ${(data?.stats?.urgentAlerts || 0) > 0 ? 'bg-danger-100 dark:bg-danger-900/30 text-danger-600 dark:text-danger-400' : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500'}`}>
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                    </div>
                </Card>

                <Card className="dark:bg-slate-900 dark:border-slate-800">
                    <p className="text-gray-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">RDV Aujourd'hui</p>
                    <div className="flex justify-between items-end mt-2">
                        <h3 className="text-4xl font-black text-gray-800 dark:text-white">{data?.stats?.appointmentsToday || 0}</h3>
                        <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Critical Alerts */}
                <Card header="Alertes Critiques à Traiter">
                    <div className="space-y-4">
                        {data?.recentAlertes && data.recentAlertes.length > 0 ? (
                            data.recentAlertes.map((alerte: any) => (
                                <div key={alerte.id} className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl hover:shadow-md transition-all group">
                                    <div className={`w-2 h-12 rounded-full ${alerte.severity === 'CRITICAL' ? 'bg-danger-500' : 'bg-orange-500'}`}></div>
                                    <div className="flex-grow">
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-gray-900 dark:text-white">{alerte.patient?.user?.firstName} {alerte.patient?.user?.lastName}</span>
                                            <span className="text-[10px] bg-danger-50 dark:bg-danger-900/30 text-danger-700 dark:text-danger-400 px-2 py-0.5 rounded font-bold border border-danger-100 dark:border-danger-800">{alerte.severity}</span>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">{alerte.message}</p>
                                        <p className="text-[10px] text-gray-400 dark:text-slate-500 mt-1 uppercase font-semibold">{new Date(alerte.createdAt).toLocaleString()}</p>
                                    </div>
                                    <Link to="/medecin/alertes">
                                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity dark:hover:bg-slate-700 dark:text-slate-300">Consulter</Button>
                                    </Link>
                                </div>
                            ))
                        ) : (
                            <p className="text-center py-10 text-gray-500 dark:text-slate-500 text-sm">Aucune alerte critique en attente ✨</p>
                        )}
                        <Link to="/medecin/alertes">
                            <Button variant="outline" size="sm" className="w-full mt-2 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Gérer toutes les alertes</Button>
                        </Link>
                    </div>
                </Card>

                {/* Schedule */}
                <Card header="Agenda du Jour">
                    <div className="space-y-4">
                        {data?.todayAppointments && data.todayAppointments.length > 0 ? (
                            data.todayAppointments.map((rdv: any) => (
                                <div key={rdv.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors border-b border-gray-50 dark:border-slate-800 last:border-0 pb-4">
                                    <div className="text-sm font-black text-primary-600 dark:text-primary-400 w-16">
                                        {new Date(rdv.dateTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                    <div className="flex-grow">
                                        <p className="text-sm font-bold text-gray-800 dark:text-white">{rdv.patient?.user?.firstName} {rdv.patient?.user?.lastName}</p>
                                        <p className="text-xs text-gray-400 dark:text-slate-500 capitalize">
                                            {rdv.type === 'VISIO' ? 'Vidéoconsultation' : 'Présentiel'} • {rdv.reason || 'Suivi'}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        {rdv.type === 'VISIO' && (
                                            <Button 
                                                variant="primary" 
                                                size="sm" 
                                                className="bg-indigo-600 hover:bg-indigo-700 h-8 px-3"
                                                onClick={() => setActiveCall({ id: rdv.id.toString(), name: `${rdv.patient?.user?.firstName} ${rdv.patient?.user?.lastName}` })}
                                            >
                                                <Video size={14} className="mr-1" /> Lancer
                                            </Button>
                                        )}
                                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 flex items-center justify-center dark:hover:bg-slate-700">
                                            <svg className="w-5 h-5 text-gray-400 dark:text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                                            </svg>
                                        </Button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-center py-10 text-gray-500 dark:text-slate-500 text-sm">Pas de consultations prévues aujourd'hui.</p>
                        )}
                        <Link to="/medecin/agenda">
                            <Button variant="outline" size="sm" className="w-full mt-2 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Ouvrir l'agenda complet</Button>
                        </Link>
                    </div>
                </Card>
            </div>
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

export default MedecinDashboard;
