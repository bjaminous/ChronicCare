import React, { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import api from '../../services/api';
import { messageService, ConversationSummary } from '../../services/messageService';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LineChart from '../../components/charts/LineChart';
import { Constante, Alerte, RendezVous } from '../../types/constante.types';
import { Link } from 'react-router-dom';
import { ordonnanceService } from '../../services/ordonnance.service';
import { Ordonnance } from '../../types/ordonnance.types';
import { generateOrdonnancePDF } from '../../utils/pdfGenerator';
import { Video } from 'lucide-react';
import VideoConsultation from '../../components/video/VideoConsultation';

const PatientDashboard: React.FC = () => {
    const { user } = useAuth();
    const [data, setData] = useState<{
        latestConstantes: Constante[];
        unresolvedAlertes: Alerte[];
        upcomingRendezVous: RendezVous[];
        recentConversations: ConversationSummary[];
        ordonnances: Ordonnance[];
    } | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeCall, setActiveCall] = useState<{ id: string; name: string } | null>(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [dashboardRes, conversationsRes, ordonnancesRes] = await Promise.all([
                    api.get('/patients/dashboard'),
                    messageService.getConversations(),
                    ordonnanceService.getMyOrdonnances()
                ]);
                setData({
                    ...dashboardRes.data,
                    recentConversations: conversationsRes.slice(0, 3), // Show latest 3
                    ordonnances: ordonnancesRes
                });
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="animate-pulse space-y-8">
                <div className="h-10 bg-gray-200 dark:bg-slate-800 rounded w-1/4"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="h-32 bg-gray-200 dark:bg-slate-800 rounded"></div>
                    <div className="h-32 bg-gray-200 dark:bg-slate-800 rounded"></div>
                    <div className="h-32 bg-gray-200 dark:bg-slate-800 rounded"></div>
                </div>
                <div className="h-64 bg-gray-200 dark:bg-slate-800 rounded"></div>
            </div>
        );
    }

    const latestStats = data?.latestConstantes?.[0];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Bonjour, {user?.firstName} 👋</h1>
                <p className="text-gray-600 dark:text-slate-400 mt-1">Voici le résumé de votre état de santé aujourd'hui.</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-l-4 border-primary-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-slate-400 uppercase">Tension Artérielle</p>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                                {latestStats?.systolicBP ? `${latestStats.systolicBP}/${latestStats.diastolicBP}` : '--/--'}
                                <span className="text-sm font-normal text-gray-500 dark:text-slate-400 ml-1">mmHg</span>
                            </h3>
                        </div>
                        <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg text-primary-600 dark:text-primary-400">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                    </div>
                </Card>

                <Card className="border-l-4 border-secondary-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-slate-400 uppercase">Glycémie</p>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                                {latestStats?.bloodGlucose || '--'}
                                <span className="text-sm font-normal text-gray-500 dark:text-slate-400 ml-1">mg/dL</span>
                            </h3>
                        </div>
                        <div className="p-2 bg-secondary-100 dark:bg-secondary-900/30 rounded-lg text-secondary-600 dark:text-secondary-400">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                        </div>
                    </div>
                </Card>

                <Card className="border-l-4 border-accent-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-slate-400 uppercase">Rythme Cardiaque</p>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                                {latestStats?.heartRate || '--'}
                                <span className="text-sm font-normal text-gray-500 dark:text-slate-400 ml-1">BPM</span>
                            </h3>
                        </div>
                        <div className="p-2 bg-accent-100 dark:bg-accent-950/30 rounded-lg text-accent-600 dark:text-accent-400">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                    </div>
                </Card>

                <Card className="border-l-4 border-blue-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-slate-400 uppercase">Oxygène (SpO2)</p>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                                {latestStats?.oxygenSaturation || '--'}
                                <span className="text-sm font-normal text-gray-500 dark:text-slate-400 ml-1">%</span>
                            </h3>
                        </div>
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Analytics and Ordonnances (Left/Center) */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Chart */}
                    <Card header="Évolution de la Tension Artérielle" className="h-full">
                        <div className="h-[400px] mt-4">
                            {data?.latestConstantes && data.latestConstantes.length > 0 ? (
                                <LineChart
                                    data={[...data.latestConstantes].reverse().map(c => ({
                                        ...c,
                                        date: new Date(c.measuredAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
                                    }))}
                                    xAxisKey="date"
                                    lines={[
                                        { key: 'systolicBP', color: '#16a34a', name: 'Systolique' },
                                        { key: 'diastolicBP', color: '#14b8a6', name: 'Diastolique' }
                                    ]}
                                    yAxisLabel="mmHg"
                                    height="100%"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-500 dark:text-slate-500 italic">
                                    Pas de données historiques à afficher
                                </div>
                            )}
                        </div>
                        <div className="mt-8 flex justify-center gap-4">
                            <Link to="/constantes">
                                <Button>Nouvelle Mesure</Button>
                            </Link>
                            <Link to="/graphiques">
                                <Button variant="secondary">Voir plus d'analyses</Button>
                            </Link>
                        </div>
                    </Card>

                    {/* Ordonnances */}
                    <Card header="Mes Ordonnances Récentes">
                        <div className="space-y-4">
                            {data?.ordonnances && data.ordonnances.length > 0 ? (
                                data.ordonnances.slice(0, 3).map((ord) => (
                                    <div key={ord.id} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-white dark:bg-slate-700 rounded-lg text-primary-600 dark:text-primary-400 shadow-sm border border-gray-100 dark:border-slate-600">
                                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-800 dark:text-white">Ordonnance du {new Date(ord.date).toLocaleDateString('fr-FR')}</p>
                                                <p className="text-sm text-gray-500 dark:text-slate-400">Dr. {ord.medecin?.user?.lastName} • {ord.medicaments.length} médicament(s)</p>
                                            </div>
                                        </div>
                                        <Button 
                                            variant="outline" 
                                            size="sm" 
                                            className="flex items-center gap-2"
                                            onClick={() => generateOrdonnancePDF(ord)}
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                            </svg>
                                            <span className="hidden sm:inline">Télécharger PDF</span>
                                        </Button>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center py-6 text-gray-500 italic">Aucune ordonnance récente</p>
                            )}
                            <Link to="/ordonnances">
                                <Button variant="ghost" className="w-full text-primary-600 dark:text-primary-400">Voir toutes les ordonnances</Button>
                            </Link>
                        </div>
                    </Card>
                </div>

                {/* Sidebar (Right) Alerts & Appointments */}
                <div className="space-y-8">
                    {/* Alerts */}
                    <Card header="Alertes Récentes" className="h-fit">
                        <div className="space-y-4">
                            {data?.unresolvedAlertes && data.unresolvedAlertes.length > 0 ? (
                                data.unresolvedAlertes.map((alerte) => (
                                    <div key={alerte.id} className={`p-4 rounded-xl border-l-4 flex gap-3 ${alerte.severity === 'CRITICAL' ? 'bg-danger-50 dark:bg-danger-950/30 border-danger-500 text-danger-800 dark:text-danger-300' :
                                        alerte.severity === 'HIGH' ? 'bg-orange-50 dark:bg-orange-950/30 border-orange-500 text-orange-800 dark:text-orange-300' :
                                            'bg-warning-50 dark:bg-warning-950/30 border-warning-500 text-warning-800 dark:text-warning-300'
                                        }`}>
                                        <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <div>
                                            <p className="text-sm font-bold capitalize">{alerte.type.replace(/_/g, ' ')}</p>
                                            <p className="text-xs mt-1">{alerte.message}</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8 text-gray-500">
                                    <svg className="w-12 h-12 mx-auto text-gray-200 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <p className="text-sm text-gray-500 dark:text-slate-400">Aucune alerte active</p>
                                </div>
                            )}
                        </div>
                    </Card>

                    {/* Appointments */}
                    <Card header="Prochains Rendez-vous">
                        <div className="space-y-4">
                            {data?.upcomingRendezVous && data.upcomingRendezVous.length > 0 ? (
                                data.upcomingRendezVous.map((rdv) => (
                                    <div key={rdv.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                        <div className="bg-primary-100 dark:bg-primary-900/40 p-2 rounded-lg text-primary-700 dark:text-primary-300 flex flex-col items-center min-w-[50px] border border-primary-200 dark:border-primary-800">
                                            <span className="text-xs font-bold">{new Date(rdv.dateTime).toLocaleDateString('fr-FR', { day: '2-digit' })}</span>
                                            <span className="text-[10px] uppercase">{new Date(rdv.dateTime).toLocaleDateString('fr-FR', { month: 'short' })}</span>
                                        </div>
                                        <div className="flex-grow">
                                            <p className="text-sm font-bold text-gray-800 dark:text-white">Dr. {rdv.medecin?.user?.lastName}</p>
                                            <p className="text-xs text-gray-500 dark:text-slate-400">
                                                {new Date(rdv.dateTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} • {rdv.type === 'VISIO' ? 'Vidéoconsultation' : 'Présentiel'}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {rdv.type === 'VISIO' && (
                                                <Button 
                                                    variant="primary" 
                                                    size="sm" 
                                                    className="bg-indigo-600 hover:bg-indigo-700 h-8 px-3"
                                                    onClick={() => setActiveCall({ id: rdv.id.toString(), name: `Dr. ${rdv.medecin?.user?.lastName}` })}
                                                >
                                                    <Video size={14} className="mr-1" /> Rejoindre
                                                </Button>
                                            )}
                                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 flex items-center justify-center">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </Button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center py-6 text-gray-500 text-sm">Pas de rendez-vous prévu</p>
                            )}
                            <Link to="/rendez-vous">
                                <Button variant="outline" size="sm" className="w-full mt-4">Voir tout l'agenda</Button>
                            </Link>
                        </div>
                    </Card>

                    {/* Recent Messages */}
                    <Card header="Messages Récents">
                        <div className="space-y-4">
                            {data?.recentConversations && data.recentConversations.length > 0 ? (
                                data.recentConversations.map((conv) => (
                                    <div key={conv.partnerId} className="p-3 bg-gray-50 dark:bg-slate-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 border border-gray-100 dark:border-slate-800 transition-colors cursor-pointer">
                                        <p className="text-xs font-bold text-gray-800 dark:text-white italic">
                                            Dr {conv.partnerFirstName} {conv.partnerLastName}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-slate-300 line-clamp-1 truncate">{conv.lastMessage}</p>
                                        <div className="flex items-center justify-between mt-1">
                                            <p className="text-[10px] text-gray-400 dark:text-gray-500">
                                                {conv.lastMessageAt ? new Date(conv.lastMessageAt).toLocaleDateString() : 'Nouveau'}
                                            </p>
                                            {conv.unreadCount > 0 && (
                                                <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-semibold px-1.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                                                    {conv.unreadCount} non lu
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center py-6 text-gray-500 text-sm">Pas de nouveaux messages</p>
                            )}
                            <Link to="/messages">
                                <Button variant="outline" size="sm" className="w-full mt-2">Accéder à la messagerie</Button>
                            </Link>
                        </div>
                    </Card>
                </div>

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

export default PatientDashboard;
