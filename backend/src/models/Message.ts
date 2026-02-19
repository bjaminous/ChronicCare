/**
 * Message model DTOs
 * Represents the shape of data exchanged with the API for the messaging system.
 */

/** Minimal user info embedded in message responses */
export interface MessageUserInfo {
    id: number;
    firstName: string;
    lastName: string;
    role: string;
}

/** Full message record returned by the API */
export interface MessageDTO {
    id: number;
    senderId: number;
    receiverId: number;
    subject?: string | null;
    content: string;
    isRead: boolean;
    createdAt: Date;
    /** Sender user details (joined from users table) */
    sender: MessageUserInfo;
}

/** Payload required to create a new message */
export interface CreateMessageDTO {
    senderId: number;
    receiverId: number;
    subject?: string;
    content: string;
}

/** Payload for updating a message */
export interface UpdateMessageDTO {
    isRead?: boolean;
}

/**
 * Summary of a conversation between two users.
 * Used to populate the conversation list sidebar.
 */
export interface ConversationSummary {
    /** The other user in the conversation */
    partnerId: number;
    partnerFirstName: string;
    partnerLastName: string;
    partnerRole: string;
    /** Preview of the last exchanged message */
    lastMessage: string;
    lastMessageAt: Date;
    /** Number of messages not yet read by the current user */
    unreadCount: number;
}
