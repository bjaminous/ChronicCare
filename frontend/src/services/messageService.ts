import api from './api';
import { Message } from '../types/constante.types';

export const messageService = {
    // Get patient's messages
    async getMessages(): Promise<Message[]> {
        const response = await api.get('/patients/messages');
        return response.data;
    },

    // Send a new message
    async sendMessage(data: {
        receiverId: number;
        content: string;
    }): Promise<Message> {
        const response = await api.post('/patients/messages', data);
        return response.data;
    },

    // Get unread count
    async getUnreadCount(): Promise<{ count: number }> {
        const response = await api.get('/patients/messages/count');
        return response.data;
    }
};
