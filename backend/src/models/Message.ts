export interface MessageDTO {
    id: number;
    senderId: number;
    receiverId: number;
    subject?: string | null;
    content: string;
    isRead: boolean;
    createdAt: Date;
}

export interface CreateMessageDTO {
    senderId: number;
    receiverId: number;
    subject?: string;
    content: string;
}

export interface UpdateMessageDTO {
    isRead?: boolean;
}
