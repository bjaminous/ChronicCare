/**
 * chatbotService.ts
 * Type-safe service layer for the VitaCare chatbot and medical glossary.
 */
import api from './api';

export interface MedicalTerm {
    id: number;
    terme: string;
    definitionSimple: string;
    definitionMedicale: string;
    conseils: string | null;
    niveauRisque: string | null;
    createdAt: string;
}

export interface ChatbotMessage {
    id: number;
    userId: number;
    role: string;
    question: string;
    reponse: string;
    createdAt: string;
}

export const chatbotService = {
    /**
     * Get chatbot greeting.
     */
    async getGreeting(): Promise<{ greeting: string }> {
        const response = await api.get<{ greeting: string }>('/chatbot/greeting');
        return response.data;
    },

    /**
     * Ask a question to the medical chatbot.
     */
    async askQuestion(question: string): Promise<{ response: string }> {
        const response = await api.post<{ response: string }>('/chatbot/ask', { question });
        return response.data;
    },

    /**
     * Get chatbot conversation history.
     */
    async getHistory(): Promise<ChatbotMessage[]> {
        const response = await api.get<ChatbotMessage[]>('/chatbot/history');
        return response.data;
    },

    /**
     * Get all medical terms for the glossary.
     */
    async getMedicalTerms(): Promise<MedicalTerm[]> {
        const response = await api.get<MedicalTerm[]>('/medical-terms');
        return response.data;
    },

    /**
     * Search for medical terms.
     */
    async searchMedicalTerms(query: string): Promise<MedicalTerm[]> {
        const response = await api.get<MedicalTerm[]>(`/medical-terms/search/${encodeURIComponent(query)}`);
        return response.data;
    }
};
