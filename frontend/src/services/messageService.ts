/**
 * messageService.ts
 * Type-safe service layer for the ChronicCare messaging API.
 * Talks to GET/POST/PUT /api/messages/* endpoints.
 */
import api from './api';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Minimal user info attached to every message */
export interface MessagePartner {
    id: number;
    firstName: string;
    lastName: string;
    role: string;
}

/** Full message record including sender details */
export interface MessageWithSender {
    id: number;
    senderId: number;
    receiverId: number;
    subject: string | null;
    content: string;
    isRead: boolean;
    createdAt: string;
    sender: MessagePartner;
}

/**
 * Summary card shown in the conversation sidebar.
 * Combines both existing-conversation and new-contact data.
 */
export interface ConversationSummary {
    partnerId: number;
    partnerFirstName: string;
    partnerLastName: string;
    partnerRole: string;
    /** Specialization (doctors only) */
    specialization?: string;
    /** Last message preview — undefined if no messages yet */
    lastMessage?: string;
    lastMessageAt?: string;
    unreadCount: number;
    /** True if this contact has never exchanged messages with the current user */
    isNewContact?: boolean;
}

/** Response from GET /api/messages/conversation/:userId */
export interface ConversationResponse {
    messages: MessageWithSender[];
    partner: MessagePartner;
}

/** Payload for sending a new message */
export interface SendMessagePayload {
    receiverId: number;
    content: string;
    subject?: string;
}

/** Raw contact returned by GET /api/messages/contacts */
export interface Contact {
    id: number;
    firstName: string;
    lastName: string;
    role: string;
    medecin?: { specialization: string; licenseNumber: string } | null;
    patient?: { dateOfBirth: string; chronicDiseases: string | null; bloodType: string | null } | null;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Merges the full contacts list with existing conversation data.
 * - Contacts with messages → enriched with lastMessage, unreadCount
 * - Contacts without messages → shown as new contacts (isNewContact: true)
 * - Sorted: existing conversations first (newest first), then new contacts alpha
 */
export function mergeContactsWithConversations(
    contacts: Contact[],
    conversations: ConversationSummary[]
): ConversationSummary[] {
    const convMap = new Map(conversations.map((c) => [c.partnerId, c]));

    const result: ConversationSummary[] = contacts.map((contact) => {
        const existing = convMap.get(contact.id);
        if (existing) return existing; // already has full conversation data
        return {
            partnerId: contact.id,
            partnerFirstName: contact.firstName,
            partnerLastName: contact.lastName,
            partnerRole: contact.role,
            specialization: contact.medecin?.specialization,
            unreadCount: 0,
            isNewContact: true,
        };
    });

    // Sort: conversations with messages first (newest), then new contacts alphabetically
    return result.sort((a, b) => {
        const aHasMsg = !a.isNewContact;
        const bHasMsg = !b.isNewContact;
        if (aHasMsg && !bHasMsg) return -1;
        if (!aHasMsg && bHasMsg) return 1;
        if (aHasMsg && bHasMsg) {
            // Both have messages, sort by date
            const dateA = a.lastMessageAt ? new Date(a.lastMessageAt).getTime() : 0;
            const dateB = b.lastMessageAt ? new Date(b.lastMessageAt).getTime() : 0;
            return dateB - dateA;
        }
        // Neither has messages, sort alphabetically
        return `${a.partnerLastName} ${a.partnerFirstName}`.localeCompare(
            `${b.partnerLastName} ${b.partnerFirstName}`
        );
    });
}

// ---------------------------------------------------------------------------
// Service
// ---------------------------------------------------------------------------

export const messageService = {
    /**
     * Get all conversation partners with preview + unread count.
     * Used to populate the left-panel list.
     */
    async getConversations(): Promise<ConversationSummary[]> {
        const response = await api.get<ConversationSummary[]>('/messages/conversations');
        return response.data;
    },

    /**
     * Get all potential messaging contacts for the current user:
     *   PATIENT → all doctors in the DB
     *   MEDECIN → all assigned patients (or all patients)
     */
    async getContacts(): Promise<Contact[]> {
        const response = await api.get<Contact[]>('/messages/contacts');
        return response.data;
    },

    /**
     * Get the full message thread with a specific user.
     * The backend auto-marks received messages as read.
     */
    async getConversation(userId: number): Promise<ConversationResponse> {
        const response = await api.get<ConversationResponse>(
            `/messages/conversation/${userId}`
        );
        return response.data;
    },

    /**
     * Send a new message.
     */
    async sendMessage(payload: SendMessagePayload): Promise<MessageWithSender> {
        const response = await api.post<MessageWithSender>('/messages', payload);
        return response.data;
    },

    /**
     * Manually mark a specific message as read (receiver only).
     */
    async markAsRead(messageId: number): Promise<void> {
        await api.put(`/messages/${messageId}/read`);
    },
};
