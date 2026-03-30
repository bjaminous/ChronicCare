/**
 * MessageBubble.tsx
 * Reusable chat bubble for a single message in a conversation thread.
 * Renders differently for sent (right) vs received (left) messages.
 */
import React from 'react';
import { MessageWithSender } from '../../services/messageService';

interface MessageBubbleProps {
    /** The message record to display */
    message: MessageWithSender;
    /** True when the logged-in user is the sender */
    isSent: boolean;
}

/**
 * Formats a Date string into a human-readable time, e.g. "14:32"
 * and shows the date if it's not today.
 */
function formatMessageTime(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date();

    const timeStr = date.toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
    });

    // If message is from a previous day, show the date too
    const isToday =
        date.getDate() === now.getDate() &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear();

    if (!isToday) {
        const dateLabel = date.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: 'short',
        });
        return `${dateLabel} · ${timeStr}`;
    }

    return timeStr;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isSent }) => {
    const timeLabel = formatMessageTime(message.createdAt);
    const senderLabel = isSent
        ? 'Moi'
        : `${message.sender.firstName} ${message.sender.lastName}`;

    return (
        <li
            className={`flex ${isSent ? 'justify-end' : 'justify-start'} gap-2`}
            role="listitem"
            aria-label={`Message de ${senderLabel} à ${timeLabel}`}
        >
            {/* Avatar — only show for received messages */}
            {!isSent && (
                <div
                    aria-hidden="true"
                    className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-600 dark:bg-emerald-700 flex items-center justify-center text-white text-xs font-bold select-none"
                >
                    {message.sender.firstName[0]}
                    {message.sender.lastName[0]}
                </div>
            )}

            <div className={`flex flex-col max-w-[75%] ${isSent ? 'items-end' : 'items-start'}`}>
                {/* Bubble */}
                <div
                    className={`
                        px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed
                        ${isSent
                            ? 'bg-emerald-600 dark:bg-emerald-700 text-white rounded-tr-none'
                            : 'bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-gray-800 dark:text-slate-200 rounded-tl-none'
                        }
                    `}
                >
                    {/* Subject line (optional) */}
                    {message.subject && (
                        <p
                            className={`text-xs font-semibold mb-1 ${isSent ? 'text-emerald-100' : 'text-emerald-700 dark:text-emerald-400'
                                }`}
                        >
                            {message.subject}
                        </p>
                    )}
                    {/* Message content */}
                    <p className="whitespace-pre-wrap break-words">{message.content}</p>
                </div>

                {/* Timestamp + read indicator */}
                <div
                    className={`flex items-center gap-1 mt-1 ${isSent ? 'flex-row-reverse' : 'flex-row'
                        }`}
                >
                    <time
                        dateTime={message.createdAt}
                        className="text-[10px] text-gray-400 dark:text-slate-500"
                    >
                        {timeLabel}
                    </time>

                    {/* Read receipt (double-tick) for sent messages */}
                    {isSent && (
                        <span
                            aria-label={message.isRead ? 'Lu' : 'Envoyé'}
                            title={message.isRead ? 'Lu' : 'Envoyé'}
                            className={`text-[10px] ${message.isRead ? 'text-emerald-500' : 'text-gray-400'}`}
                        >
                            {message.isRead ? '✓✓' : '✓'}
                        </span>
                    )}
                </div>
            </div>

            {/* Avatar placeholder for alignment when sent */}
            {isSent && <div className="w-8 flex-shrink-0" aria-hidden="true" />}
        </li>
    );
};

export default MessageBubble;
