/**
 * medecin/Messages.tsx
 * Médecin messaging interface for VitaCare.
 *
 * Layout:
 *  ┌──────────────────────────────────────────┐
 *  │  Patient list       │  Active chat thread │
 *  │  (left panel)       │  (right panel)      │
 *  └──────────────────────────────────────────┘
 *
 * Features:
 *  - Lists all patient conversations
 *  - Full threaded chat per patient with MessageBubble
 *  - ChatInput for replying
 *  - Auto-scroll to latest message
 *  - Polls for new messages every 5 seconds
 *  - Responsive: stacks vertically on mobile
 */
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../../hooks/useAuth';
import {
    messageService,
    ConversationSummary,
    MessageWithSender,
    MessagePartner,
    mergeContactsWithConversations,
} from '../../services/messageService';
import MessageBubble from '../../components/common/MessageBubble';
import ChatInput from '../../components/common/ChatInput';

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

/** Single patient row in the sidebar */
const PatientConversationItem: React.FC<{
    conv: ConversationSummary;
    isActive: boolean;
    onClick: () => void;
}> = ({ conv, isActive, onClick }) => (
    <button
        onClick={onClick}
        aria-current={isActive ? 'true' : undefined}
        className={`
            w-full text-left px-4 py-3 flex items-center gap-3 transition-colors duration-150
            ${isActive
                ? 'bg-emerald-50 border-l-4 border-emerald-600'
                : 'hover:bg-gray-50 border-l-4 border-transparent'}
        `}
    >
        {/* Avatar */}
        <div className="flex-shrink-0 w-11 h-11 rounded-full bg-emerald-100 dark:bg-emerald-900 border-2 border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-sm font-bold select-none">
            {conv.partnerFirstName[0]}{conv.partnerLastName[0]}
        </div>

        <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
                <span className="text-sm font-semibold text-gray-800 dark:text-slate-200 truncate">
                    {conv.partnerFirstName} {conv.partnerLastName}
                </span>
                {conv.lastMessageAt ? (
                    <time className="text-[10px] text-gray-400 flex-shrink-0">
                        {new Date(conv.lastMessageAt).toLocaleTimeString('fr-FR', {
                            hour: '2-digit',
                            minute: '2-digit',
                        })}
                    </time>
                ) : (
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Nouveau</span>
                )}
            </div>
            <p className="text-xs text-gray-500 dark:text-slate-500 truncate mt-0.5">
                {conv.lastMessage || 'Démarrer une conversation'}
            </p>
        </div>

        {/* Unread badge */}
        {conv.unreadCount > 0 && (
            <span
                aria-label={`${conv.unreadCount} message(s) non lu(s)`}
                className="flex-shrink-0 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold"
            >
                {conv.unreadCount > 9 ? '9+' : conv.unreadCount}
            </span>
        )}
    </button>
);

/** Empty state for the sidebar */
const NoPatientConversations: React.FC = () => (
    <div className="flex flex-col items-center justify-center flex-1 px-6 text-center text-gray-400 py-16">
        <svg className="w-14 h-14 mb-4 opacity-25" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <p className="text-sm font-medium text-gray-500">Aucun message patient</p>
        <p className="text-xs mt-1">Les messages de vos patients apparaîtront ici.</p>
    </div>
);

/** Empty state when no conversation is selected */
const NoChatSelected: React.FC = () => (
    <div className="flex flex-col items-center justify-center flex-1 text-center text-gray-400 dark:text-slate-600 gap-3">
        <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
            <svg className="w-10 h-10 text-emerald-300 dark:text-emerald-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
        </div>
        <div>
            <p className="text-sm font-medium text-gray-600 dark:text-slate-400">Sélectionnez un patient</p>
            <p className="text-xs text-gray-400 dark:text-slate-600 mt-1">La conversation s'affichera ici.</p>
        </div>
    </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────────────────

const MedecinMessages: React.FC = () => {
    const { user } = useAuth();

    // Conversation sidebar state
    const [conversations, setConversations] = useState<ConversationSummary[]>([]);
    const [convsLoading, setConvsLoading] = useState(true);

    // Active thread state
    const [activePartnerId, setActivePartnerId] = useState<number | null>(null);
    const [activePartner, setActivePartner] = useState<MessagePartner | null>(null);
    const [messages, setMessages] = useState<MessageWithSender[]>([]);
    const [threadLoading, setThreadLoading] = useState(false);

    // Compose + UI state
    const [draft, setDraft] = useState('');
    const [sending, setSending] = useState(false);
    const [sendError, setSendError] = useState<string | null>(null);
    const [showChat, setShowChat] = useState(false); // Mobile toggle

    const scrollRef = useRef<HTMLUListElement>(null);
    const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // ── Fetch conversation list and contacts ──────────────────────────────────
    const fetchConversations = useCallback(async () => {
        try {
            const [convs, contacts] = await Promise.all([
                messageService.getConversations(),
                messageService.getContacts(),
            ]);
            const merged = mergeContactsWithConversations(contacts, convs);
            setConversations(merged);
        } catch (err) {
            console.error('Error fetching conversations:', err);
        } finally {
            setConvsLoading(false);
        }
    }, []);

    // ── Fetch active thread ──────────────────────────────────────────────────
    const fetchThread = useCallback(
        async (partnerId: number, showSpinner = false) => {
            if (showSpinner) setThreadLoading(true);
            try {
                const result = await messageService.getConversation(partnerId);
                setMessages(result.messages);
                setActivePartner(result.partner);
                // Clear unread badge in sidebar
                setConversations((prev) =>
                    prev.map((c) => (c.partnerId === partnerId ? { ...c, unreadCount: 0 } : c))
                );
            } catch (err) {
                console.error('Error fetching thread:', err);
            } finally {
                setThreadLoading(false);
            }
        },
        []
    );

    // ── Lifecycle ────────────────────────────────────────────────────────────
    useEffect(() => {
        fetchConversations();
    }, [fetchConversations]);

    useEffect(() => {
        pollRef.current = setInterval(() => {
            fetchConversations();
            if (activePartnerId) fetchThread(activePartnerId);
        }, 5000);

        return () => {
            if (pollRef.current) clearInterval(pollRef.current);
        };
    }, [fetchConversations, fetchThread, activePartnerId]);

    // ── Auto-scroll ──────────────────────────────────────────────────────────
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    // ── Select conversation ──────────────────────────────────────────────────
    const handleSelectConversation = (partnerId: number) => {
        setActivePartnerId(partnerId);
        setMessages([]);
        setDraft('');
        setSendError(null);
        setShowChat(true);
        fetchThread(partnerId, true);
    };

    // ── Send message ─────────────────────────────────────────────────────────
    const handleSend = async () => {
        if (!draft.trim() || !activePartnerId) return;
        setSending(true);
        setSendError(null);

        try {
            const sent = await messageService.sendMessage({
                receiverId: activePartnerId,
                content: draft.trim(),
            });
            // Optimistic update
            setMessages((prev) => [...prev, sent]);
            setDraft('');
            fetchConversations();
        } catch (err: any) {
            setSendError(
                err?.response?.data?.error || 'Impossible d\'envoyer le message. Réessayez.'
            );
        } finally {
            setSending(false);
        }
    };

    // ── Count total unread for header badge ───────────────────────────────────
    const totalUnread = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

    // ────────────────────────────────────────────────────────────────────────
    // Render
    // ────────────────────────────────────────────────────────────────────────
    return (
        <div className="flex flex-col h-[calc(100vh-100px)]">
            {/* Page header */}
            <div className="mb-4 flex items-start justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        Messages
                        {totalUnread > 0 && (
                            <span
                                aria-label={`${totalUnread} message(s) non lu(s)`}
                                className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-500 text-white text-xs font-bold"
                            >
                                {totalUnread > 9 ? '9+' : totalUnread}
                            </span>
                        )}
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">
                        Correspondance sécurisée avec vos patients.
                    </p>
                </div>
            </div>

            {/* Chat shell */}
            <div className="flex flex-1 overflow-hidden rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900 min-h-0">
                {/* ── Left panel: Patient list ──────────────────────────── */}
                <aside
                    aria-label="Patients"
                    className={`
                        ${showChat ? 'hidden md:flex' : 'flex'} flex-col
                        w-full md:w-72 lg:w-80 border-r border-gray-100 dark:border-slate-800 flex-shrink-0
                    `}
                >
                    <div className="px-4 py-3 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
                        <h2 className="text-sm font-semibold text-gray-700 dark:text-slate-400">Patients</h2>
                        {convsLoading && (
                            <svg className="w-4 h-4 animate-spin text-emerald-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 010 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z" />
                            </svg>
                        )}
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        {convsLoading && conversations.length === 0 ? (
                            <div className="p-4 space-y-3">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex items-center gap-3 animate-pulse">
                                        <div className="w-11 h-11 rounded-full bg-gray-200 dark:bg-slate-800" />
                                        <div className="flex-1 space-y-2">
                                            <div className="h-3 bg-gray-200 dark:bg-slate-800 rounded w-3/4" />
                                            <div className="h-2 bg-gray-200 dark:bg-slate-800 rounded w-1/2" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : conversations.length === 0 ? (
                            <NoPatientConversations />
                        ) : (
                            <nav aria-label="Liste des patients">
                                {conversations.map((conv) => (
                                    <PatientConversationItem
                                        key={conv.partnerId}
                                        conv={conv}
                                        isActive={conv.partnerId === activePartnerId}
                                        onClick={() => handleSelectConversation(conv.partnerId)}
                                    />
                                ))}
                            </nav>
                        )}
                    </div>
                </aside>

                {/* ── Right panel: Chat thread ──────────────────────────── */}
                <main
                    aria-label="Fil de conversation"
                    className={`
                        ${showChat ? 'flex' : 'hidden md:flex'}
                        flex-1 flex-col min-w-0
                    `}
                >
                    {activePartnerId && activePartner ? (
                        <>
                            {/* Thread header */}
                            <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 dark:border-slate-800 bg-gray-50/60 dark:bg-slate-800/20">
                                {/* Back (mobile) */}
                                <button
                                    onClick={() => setShowChat(false)}
                                    className="md:hidden p-1 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-500"
                                    aria-label="Retour à la liste"
                                >
                                    <svg className="w-5 h-5 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>

                                {/* Avatar */}
                                <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-900 border-2 border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-xs font-bold select-none flex-shrink-0">
                                    {activePartner.firstName[0]}{activePartner.lastName[0]}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-gray-800 dark:text-slate-200">
                                        {activePartner.firstName} {activePartner.lastName}
                                    </p>
                                    <p className="text-xs text-gray-400 dark:text-slate-500 capitalize">
                                        {activePartner.role.toLowerCase()}
                                    </p>
                                </div>
                            </div>

                            {/* Messages */}
                            {threadLoading ? (
                                <div className="flex-1 flex items-center justify-center">
                                    <svg className="w-8 h-8 animate-spin text-emerald-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 010 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z" />
                                    </svg>
                                </div>
                            ) : (
                                <ul
                                    ref={scrollRef}
                                    role="list"
                                    aria-label="Messages"
                                    className="flex-1 overflow-y-auto px-4 py-6 space-y-4 scroll-smooth"
                                >
                                    {messages.length === 0 ? (
                                        <li className="text-center text-gray-400 dark:text-slate-600 text-sm py-12">
                                            Aucun message — commencez la conversation !
                                        </li>
                                    ) : (
                                        messages.map((msg) => (
                                            <MessageBubble
                                                key={msg.id}
                                                message={msg}
                                                isSent={msg.senderId === user?.id}
                                            />
                                        ))
                                    )}
                                </ul>
                            )}

                            {/* Error banner */}
                            {sendError && (
                                <div
                                    role="alert"
                                    className="mx-4 mb-2 px-4 py-2 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700 flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {sendError}
                                    <button
                                        onClick={() => setSendError(null)}
                                        className="ml-auto text-red-400 hover:text-red-600"
                                        aria-label="Fermer"
                                    >
                                        ✕
                                    </button>
                                </div>
                            )}

                            {/* Compose */}
                            <ChatInput
                                value={draft}
                                onChange={setDraft}
                                onSend={handleSend}
                                disabled={sending}
                                placeholder={`Répondre à ${activePartner.firstName} ${activePartner.lastName}…`}
                            />
                        </>
                    ) : (
                        <NoChatSelected />
                    )}
                </main>
            </div>
        </div>
    );
};

export default MedecinMessages;
