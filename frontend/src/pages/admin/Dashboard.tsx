import React, { useEffect, useState } from 'react';
import Card from '../../components/common/Card';
import api from '../../services/api';

const AdminDashboard: React.FC = () => {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/admin/dashboard');
                setStats(response.data);
            } catch (err) {
                console.error('Error fetching admin stats:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="animate-pulse space-y-6"><div className="h-12 bg-gray-200 rounded w-1/4"></div><div className="grid grid-cols-4 gap-6"><div className="h-40 bg-gray-200 rounded"></div><div className="h-40 bg-gray-200 rounded"></div><div className="h-40 bg-gray-200 rounded"></div><div className="h-40 bg-gray-200 rounded"></div></div></div>;

    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Console d'Administration</h1>
                <p className="text-gray-600 mt-1">Surroundings, performances et gestion globale du système.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-b-4 border-primary-500">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Utilisateurs Totaux</p>
                    <div className="flex items-center justify-between mt-4">
                        <span className="text-4xl font-black text-gray-900">{stats?.userCounts?._all || 0}</span>
                        <div className="p-3 bg-primary-50 text-primary-600 rounded-2xl">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                    </div>
                </Card>

                <Card className="bg-white border-b-4 border-secondary-500">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Patients inscrits</p>
                    <div className="flex items-center justify-between mt-4">
                        <span className="text-4xl font-black text-gray-900">{stats?.userCounts?.PATIENT || 0}</span>
                        <div className="p-3 bg-secondary-50 text-secondary-600 rounded-2xl">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                    </div>
                </Card>

                <Card className="bg-white border-b-4 border-accent-500">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Médecins actifs</p>
                    <div className="flex items-center justify-between mt-4">
                        <span className="text-4xl font-black text-gray-900">{stats?.userCounts?.MEDECIN || 0}</span>
                        <div className="p-3 bg-accent-50 text-accent-600 rounded-2xl">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                        </div>
                    </div>
                </Card>

                <Card className="bg-white border-b-4 border-danger-500">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Alertes critiques</p>
                    <div className="flex items-center justify-between mt-4">
                        <span className="text-4xl font-black text-danger-600">{stats?.totalAlertes || 0}</span>
                        <div className="p-3 bg-danger-50 text-danger-600 rounded-2xl">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card header="Dernières Activités" className="h-fit">
                    <div className="space-y-4">
                        {stats?.recentLogs && stats.recentLogs.length > 0 ? (
                            stats.recentLogs.map((log: any, i: number) => (
                                <div key={i} className="flex gap-4 p-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 rounded-lg transition-colors">
                                    <span className={`text-[10px] font-black px-2 py-0.5 rounded h-fit mt-1 ${log.level === 'error' ? 'bg-danger-100 text-danger-700' :
                                            log.level === 'warn' ? 'bg-warning-100 text-warning-700' :
                                                'bg-gray-100 text-gray-600'
                                        }`}>
                                        {log.level.toUpperCase()}
                                    </span>
                                    <div className="flex-grow">
                                        <p className="text-sm text-gray-800 font-medium">{log.message}</p>
                                        <p className="text-[11px] text-gray-400 mt-1">{log.timestamp}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-center py-6 text-gray-400 text-sm">Aucun log récent.</p>
                        )}
                    </div>
                </Card>

                <div className="space-y-8">
                    <Card header="État du Serveur">
                        <div className="flex items-center gap-6">
                            <div className="flex-1 flex flex-col items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                <span className="text-sm font-bold text-gray-500 mb-2">Latence DB</span>
                                <span className="text-2xl font-black text-primary-600">12ms</span>
                            </div>
                            <div className="flex-1 flex flex-col items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                <span className="text-sm font-bold text-gray-500 mb-2">Uptime</span>
                                <span className="text-2xl font-black text-primary-600">99.9%</span>
                            </div>
                        </div>
                        <div className="mt-6 p-4 bg-primary-600 rounded-2xl text-white">
                            <p className="text-xs font-bold uppercase tracking-widest opacity-80">Message Système</p>
                            <p className="text-sm mt-2 leading-relaxed">Le système fonctionne de manière optimale. Aucune maintenance n'est prévue pour les prochaines 24 heures.</p>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
