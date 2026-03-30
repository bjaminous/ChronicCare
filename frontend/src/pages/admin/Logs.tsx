import React, { useEffect, useState } from 'react';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import api from '../../services/api';

const LogsViewer: React.FC = () => {
    const [logs, setLogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('');

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const response = await api.get('/admin/logs');
                setLogs(response.data);
            } catch (err) {
                console.error('Error fetching logs:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchLogs();
    }, []);

    const filteredLogs = logs.filter(l =>
        l.message.toLowerCase().includes(filter.toLowerCase()) ||
        l.level.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white underline decoration-primary-500 underline-offset-8 decoration-4">Journaux Système</h1>
                    <p className="text-gray-600 dark:text-slate-400 mt-4">Consultation technique des événements et erreurs du backend.</p>
                </div>
                <div className="w-full md:w-64">
                    <Input
                        placeholder="Filtrer les messages..."
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="rounded-xl border-gray-200 dark:border-slate-700"
                    />
                </div>
            </div>

            <Card className="p-0 bg-gray-900 border-none shadow-2xl overflow-hidden">
                <div className="bg-gray-800 px-6 py-3 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="ml-4 text-xs font-mono text-gray-400">vitacare-server.log</span>
                </div>

                <div className="p-6 max-h-[600px] overflow-y-auto font-mono text-xs leading-relaxed">
                    {loading ? (
                        <p className="text-primary-400 animate-pulse text-sm">Chargement des flux de données...</p>
                    ) : filteredLogs.length > 0 ? (
                        <div className="space-y-2">
                            {filteredLogs.map((log, i) => (
                                <div key={i} className="flex gap-4 group">
                                    <span className="text-gray-600 flex-shrink-0 select-none">[{log.timestamp}]</span>
                                    <span className={`font-black flex-shrink-0 ${log.level === 'error' ? 'text-red-500' :
                                            log.level === 'warn' ? 'text-yellow-500' :
                                                'text-green-500'
                                        }`}>
                                        {log.level.toUpperCase()}
                                    </span>
                                    <span className="text-gray-300 group-hover:text-white transition-colors">{log.message}</span>
                                </div>
                            ))}
                            <div className="h-4 w-2 bg-primary-500 animate-pulse inline-block mt-4"></div>
                        </div>
                    ) : (
                        <p className="text-gray-500">Aucun log trouvé correspondant au filtre.</p>
                    )}
                </div>
            </Card>
            <p className="text-xs text-gray-400 text-right italic">Flux temps réel indisponible, rafraîchissez pour les derniers logs.</p>
        </div>
    );
};

export default LogsViewer;
