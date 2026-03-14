import React, { useState, useEffect, useRef } from 'react';
import ChatbotBubble from './ChatbotBubble';
import ChatbotInput from './ChatbotInput';
import { chatbotService } from '../../services/chatbotService';

const ChatbotWidget: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Array<{ text: string, isBot: boolean, timestamp: string }>>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [greeting, setGreeting] = useState("Bonjour ! Je suis votre assistant médical VitaCare. Comment puis-je vous aider ?");
    const scrollRef = useRef<HTMLDivElement>(null);

    // Initial load
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            initChat();
        }
    }, [isOpen]);

    // Auto-scroll
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isLoading]);

    const initChat = async () => {
        try {
            const { greeting: serverGreeting } = await chatbotService.getGreeting();
            setGreeting(serverGreeting);

            // Try to load history or just start with greeting
            const history = await chatbotService.getHistory();
            if (history.length > 0) {
                const formattedHistory = history.reverse().flatMap(h => [
                    { text: h.question, isBot: false, timestamp: h.createdAt },
                    { text: h.reponse, isBot: true, timestamp: h.createdAt }
                ]);
                setMessages(formattedHistory);
            } else {
                setMessages([{ text: serverGreeting, isBot: true, timestamp: new Date().toISOString() }]);
            }
        } catch (error) {
            console.error('Failed to init chatbot:', error);
            setMessages([{ text: greeting, isBot: true, timestamp: new Date().toISOString() }]);
        }
    };

    const handleSend = async (text: string) => {
        const userMsg = { text, isBot: false, timestamp: new Date().toISOString() };
        setMessages(prev => [...prev, userMsg]);
        setIsLoading(true);

        try {
            const { response } = await chatbotService.askQuestion(text);
            const botMsg = { text: response, isBot: true, timestamp: new Date().toISOString() };
            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            console.error('Chatbot error:', error);
            const errMsg = {
                text: "Désolé, je rencontre des difficultés techniques. Veuillez réessayer plus tard.",
                isBot: true,
                timestamp: new Date().toISOString()
            };
            setMessages(prev => [...prev, errMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Chat Window */}
            {isOpen && (
                <div className="mb-4 w-80 sm:w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-100 animate-in zoom-in slide-in-from-bottom-10 origin-bottom-right">
                    {/* Header */}
                    <div className="bg-[#2ECC71] p-4 rounded-t-2xl flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                <span className="text-white text-lg">🤖</span>
                            </div>
                            <div>
                                <h3 className="text-white font-semibold text-sm">VitaCare Bot</h3>
                                <div className="flex items-center gap-1">
                                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                                    <span className="text-emerald-50 text-[10px]">En ligne</span>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white/80 hover:text-white transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div
                        ref={scrollRef}
                        className="flex-1 overflow-y-auto p-4 bg-gray-50/50"
                    >
                        {messages.map((msg, i) => (
                            <ChatbotBubble
                                key={i}
                                message={msg.text}
                                isBot={msg.isBot}
                                timestamp={msg.timestamp}
                            />
                        ))}
                        {isLoading && (
                            <div className="flex justify-start mb-4">
                                <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none border border-gray-100 flex gap-1">
                                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer / Input */}
                    <div className="p-2 bg-gray-50/50">
                        <div className="bg-emerald-50 text-emerald-800 text-[9px] px-3 py-1 rounded-full mb-2 text-center border border-emerald-100">
                            Bot informatif uniquement • Pas de diagnostic
                        </div>
                        <ChatbotInput onSend={handleSend} disabled={isLoading} />
                    </div>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`${isOpen ? 'bg-gray-100 text-gray-800' : 'bg-[#2ECC71] text-white'
                    } w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all outline-none ring-offset-2 focus:ring-2 focus:ring-emerald-500`}
                aria-label="Toggle Chatbot"
            >
                {isOpen ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                    </svg>
                )}
            </button>
        </div>
    );
};

export default ChatbotWidget;
