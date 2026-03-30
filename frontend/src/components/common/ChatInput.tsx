/**
 * ChatInput.tsx
 * Accessible message composition area.
 * Supports: Enter to send, Shift+Enter for newline, disabled state.
 */
import React, { useRef, useEffect } from 'react';

interface ChatInputProps {
    /** Controlled value of the textarea */
    value: string;
    onChange: (value: string) => void;
    /** Called when the user submits a message */
    onSend: () => void;
    /** Disables the input and button while a message is being sent */
    disabled?: boolean;
    placeholder?: string;
}

const ChatInput: React.FC<ChatInputProps> = ({
    value,
    onChange,
    onSend,
    disabled = false,
    placeholder = 'Écrivez votre message...',
}) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize textarea height as content grows (up to 5 lines)
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(
                textareaRef.current.scrollHeight,
                120
            )}px`;
        }
    }, [value]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        // Enter without Shift → send; Shift+Enter → newline
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (value.trim() && !disabled) {
                onSend();
            }
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (value.trim() && !disabled) {
            onSend();
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex items-end gap-3 p-4 border-t border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900"
            aria-label="Formulaire de message"
        >
            {/* Textarea */}
            <label htmlFor="chat-input" className="sr-only">
                Nouveau message
            </label>
            <textarea
                id="chat-input"
                ref={textareaRef}
                rows={1}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={disabled}
                placeholder={placeholder}
                aria-label="Saisir un message"
                aria-multiline="true"
                className={`
                    flex-1 resize-none rounded-2xl border border-gray-200 dark:border-slate-700 px-4 py-3
                    text-sm text-gray-800 dark:text-slate-200 placeholder-gray-400 dark:placeholder-slate-600 bg-gray-50 dark:bg-slate-800
                    focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent
                    transition-all duration-200 max-h-[120px] overflow-y-auto
                    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
                `}
            />

            {/* Send button */}
            <button
                type="submit"
                disabled={disabled || !value.trim()}
                aria-label="Envoyer le message"
                className={`
                    flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center
                    bg-emerald-600 dark:bg-emerald-700 text-white shadow-md
                    transition-all duration-200
                    hover:bg-emerald-700 dark:hover:bg-emerald-600 active:scale-95
                    disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100
                    focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2
                `}
            >
                {disabled ? (
                    /* Spinner while sending */
                    <svg
                        className="w-5 h-5 animate-spin"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 010 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
                        />
                    </svg>
                ) : (
                    /* Send icon */
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                        />
                    </svg>
                )}
            </button>
        </form>
    );
};

export default ChatInput;
