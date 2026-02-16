import { useState, useCallback } from 'react';

interface UseApiResponse<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
    request: (...args: any[]) => Promise<T>;
    clearError: () => void;
}

export function useApi<T>(apiFunc: (...args: any[]) => Promise<T>): UseApiResponse<T> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const request = useCallback(
        async (...args: any[]): Promise<T> => {
            setLoading(true);
            setError(null);
            try {
                const result = await apiFunc(...args);
                setData(result);
                return result;
            } catch (err: any) {
                const errorMessage = err.response?.data?.error || err.message || 'An unexpected error occurred';
                setError(errorMessage);
                throw err;
            } finally {
                setLoading(false);
            }
        },
        [apiFunc]
    );

    const clearError = () => setError(null);

    return { data, loading, error, request, clearError };
}
