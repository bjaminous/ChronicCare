import React, { useState, useEffect } from 'react';
import Card from '../../components/common/Card';
import LineChart from '../../components/charts/LineChart';
import api from '../../services/api';
import { Constante } from '../../types/constante.types';

const Graphiques: React.FC = () => {
    const [constantes, setConstantes] = useState<Constante[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await api.get('/patients/constantes', { params: { limit: 50 } });
                setConstantes([...response.data].reverse());
            } catch (err) {
                console.error('Error fetching history:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    const chartData = constantes.map(c => ({
        ...c,
        date: new Date(c.measuredAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
    }));

    if (loading) return <div className="animate-pulse h-screen bg-gray-50"></div>;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Analyses Graphiques</h1>
                <p className="text-gray-600 mt-1">Évolution de vos constantes sur les 50 dernières mesures.</p>
            </div>

            <div className="grid grid-cols-1 gap-8">
                <Card header="Tension Artérielle">
                    <div className="h-[350px]">
                        <LineChart
                            data={chartData}
                            xAxisKey="date"
                            lines={[
                                { key: 'systolicBP', color: '#16a34a', name: 'Systolique (SYS)' },
                                { key: 'diastolicBP', color: '#14b8a6', name: 'Diastolique (DIA)' }
                            ]}
                            yAxisLabel="mmHg"
                        />
                    </div>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <Card header="Glycémie">
                        <div className="h-[300px]">
                            <LineChart
                                data={chartData}
                                xAxisKey="date"
                                lines={[{ key: 'bloodGlucose', color: '#ef4444', name: 'Glycémie' }]}
                                yAxisLabel="mg/dL"
                            />
                        </div>
                    </Card>

                    <Card header="Rythme Cardiaque">
                        <div className="h-[300px]">
                            <LineChart
                                data={chartData}
                                xAxisKey="date"
                                lines={[{ key: 'heartRate', color: '#6366f1', name: 'Pulsations' }]}
                                yAxisLabel="BPM"
                            />
                        </div>
                    </Card>

                    <Card header="Poids">
                        <div className="h-[300px]">
                            <LineChart
                                data={chartData}
                                xAxisKey="date"
                                lines={[{ key: 'weight', color: '#f59e0b', name: 'Poids' }]}
                                yAxisLabel="kg"
                            />
                        </div>
                    </Card>

                    <Card header="Saturation Oxygène">
                        <div className="h-[300px]">
                            <LineChart
                                data={chartData}
                                xAxisKey="date"
                                lines={[{ key: 'oxygenSaturation', color: '#0ea5e9', name: 'O2' }]}
                                yAxisLabel="%"
                            />
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Graphiques;
