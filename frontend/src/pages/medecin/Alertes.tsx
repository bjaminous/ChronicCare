import React, { useEffect, useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import api from '../../services/api';

const AlertesList: React.FC = () => {
    const [alertes, setAlertes] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'ALL' | 'CRITICAL' | 'HIGH' | 'WARNING'>('ALL');

    const fetchAlertes = async () => {
        try {
            const response = await api.get('/medecins/alertes');
            setAlertes(response.data);
        } catch (err) {
            console.error('Error fetching alertes:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAlertes();
    }, []);

    const handleResolve = async (id: number) => {
        try {
            await api.put(`/medecins/alertes/${id}`, { isResolved: true });
            fetchAlertes(); // Refresh
        } catch (err) {
            console.error('Error resolving alerte:', err);
        }
    };

    const filteredAlertes = alertes.filter(a => filter === 'ALL' || a.severity === filter);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Centre d'Alertes</h1>
                    <p className="text-gray-600 mt-1">Supervisez les anomalies de santé de vos patients.</p>
                </div>

                <div className="flex bg-gray-100 p-1 rounded-xl">
                    {(['ALL', 'CRITICAL', 'HIGH', 'WARNING'] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${filter === f ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {f === 'ALL' ? 'Toutes' : f}
                        </button>
                    ))}
                </div>
            </div>

            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Sévérité</th>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Patient</th>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Type d'alerte</th>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Message</th>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Date</th>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                Array(5).fill(0).map((_, i) => <tr key={i} className="animate-pulse px-6 py-4 h-16 bg-gray-50"></tr>)
                            ) : filteredAlertes.length > 0 ? (
                                filteredAlertes.map((alerte) => (
                                    <tr key={alerte.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-[10px] font-black tracking-tight ${alerte.severity === 'CRITICAL' ? 'bg-danger-100 text-danger-700' :
                                                    alerte.severity === 'HIGH' ? 'bg-orange-100 text-orange-700' :
                                                        'bg-warning-100 text-warning-700'
                                                }`}>
                                                {alerte.severity}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-bold text-gray-800">{alerte.patient?.user?.firstName} {alerte.patient?.user?.lastName}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm text-gray-600 font-medium capitalize">{alerte.type.replace(/_/g, ' ').toLowerCase()}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm text-gray-500 max-w-xs">{alerte.message}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-[11px] text-gray-400 font-medium">{new Date(alerte.createdAt).toLocaleString()}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Button size="sm" variant="outline" onClick={() => handleResolve(alerte.id)} className="text-primary-600 border-primary-100 hover:bg-primary-50">
                                                Marquer comme traité
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-20 text-center text-gray-400 text-sm">
                                        Aucune alerte à afficher.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default AlertesList;
