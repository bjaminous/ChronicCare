import React, { ReactNode } from 'react';

interface CardProps {
    children?: ReactNode;
    header?: ReactNode;
    footer?: ReactNode;
    className?: string;
    onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
    children,
    header,
    footer,
    className = '',
    onClick
}) => {
    return (
        <div
            className={`card bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 ${onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : ''} ${className}`}
            onClick={onClick}
        >
            {header && (
                <div className="border-b border-gray-100 dark:border-slate-800 pb-4 mb-4">
                    {typeof header === 'string' ? (
                        <h3 className="card-header mb-0 dark:text-white">{header}</h3>
                    ) : (
                        header
                    )}
                </div>
            )}
            <div className="flex-grow">
                {children}
            </div>
            {footer && (
                <div className="border-t border-gray-100 dark:border-slate-800 pt-4 mt-4 text-gray-800 dark:text-slate-200">
                    {footer}
                </div>
            )}
        </div>
    );
};

export default Card;
