import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../hooks/useAuth';
import api from '../../services/api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { messageService } from '../../services/messageService';
import { Message } from '../../types/constante.types';

const Messages: React.FC = () => {
    const { user } = useAuth();
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);
    const [newMessage, setNewMessage] = useState('');
    const [sending, setSending] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const fetchMessages = async () => {
        try {
            const data = await messageService.getMessages();
            setMessages(data);
        } catch (err) {
            console.error('Error fetching messages:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
        const interval = setInterval(fetchMessages, 10000); // Poll every 10s
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        setSending(true);
        try {
            const dashboard = await api.get('/patients/dashboard');
            const medecinId = dashboard.data.patient?.assignedMedecin?.userId;

            if (!medecinId) throw new Error('Aucun médecin assigné');

            await messageService.sendMessage({
                receiverId: medecinId,
                content: newMessage
            });
            setNewMessage('');
            fetchMessages();
        } catch (err: any) {
            alert(err.message || 'Erreur: Vous devez avoir un médecin assigné pour envoyer des messages.');
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="h-[calc(100vh-160px)] flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
                <p className="text-gray-600 mt-1">Discutez en toute sécurité avec votre équipe médicale.</p>
            </div>

            <Card className="flex-1 flex flex-col p-0 overflow-hidden relative">
                <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold">DR</div>
                        <div>
                            <p className="text-sm font-bold text-gray-800">Support Médical</p>
                            <p className="text-xs text-primary-600 flex items-center gap-1">
                                <span className="w-2 h-2 bg-primary-600 rounded-full animate-pulse"></span> Connecté
                            </p>
                        </div>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto p-6 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-5"
                >
                    {loading ? (
                        <div className="flex justify-center py-12">
                            <div className="loading h-8 w-8 text-primary-600"></div>
                        </div>
                    ) : messages.length > 0 ? (
                        messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${msg.senderId === user?.id
                                        ? 'bg-primary-600 text-white rounded-tr-none'
                                        : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none'
                                    }`}>
                                    <p className="text-sm leading-relaxed">{msg.content}</p>
                                    <p className={`text-[10px] mt-2 ${msg.senderId === user?.id ? 'text-primary-100' : 'text-gray-400'}`}>
                                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-20 text-gray-400">
                            <svg className="w-16 h-16 mx-auto mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                            </svg>
                            <p>Commencez la conversation avec votre médecin.</p>
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-gray-100">
                    <form onSubmit={handleSend} className="flex gap-3">
                        <input
                            type="text"
                            placeholder="Écrivez votre message..."
                            className="input rounded-full"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            disabled={sending}
                        />
                        <Button
                            type="submit"
                            className="rounded-full w-12 h-12 p-0 flex-shrink-0"
                            isLoading={sending}
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </Button>
                    </form>
                </div>
            </Card>
        </div>
    );
};

export default Messages;
