import React from 'react';
import ReactMarkdown from 'react-markdown';

interface ChatbotBubbleProps {
    message: string;
    isBot: boolean;
    timestamp: string;
}

const ChatbotBubble: React.FC<ChatbotBubbleProps> = ({ message, isBot, timestamp }) => {
    return (
        <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-4 animate-in fade-in slide-in-from-bottom-2`}>
            <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl shadow-sm ${isBot
                        ? 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                        : 'bg-[#2ECC71] text-white rounded-tr-none'
                    }`}
            >
                <div className="prose prose-sm max-w-none">
                    <ReactMarkdown>{message}</ReactMarkdown>
                </div>
                <div
                    className={`text-[10px] mt-1 ${isBot ? 'text-gray-400' : 'text-emerald-100'} text-right`}
                >
                    {new Date(timestamp).toLocaleTimeString('fr-FR', {
                        hour: '2-digit',
                        minute: '2-digit',
                    })}
                </div>
            </div>
        </div>
    );
};

export default ChatbotBubble;
