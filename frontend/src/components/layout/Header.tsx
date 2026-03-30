import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../../logo.png';
import { useAuth } from '../../hooks/useAuth';
import Button from '../common/Button';
import ThemeToggle from '../ThemeToggle';

interface HeaderProps {
    onMenuClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 h-16 flex items-center justify-between px-4 md:px-6 sticky top-0 z-40 transition-colors duration-300">
            <div className="flex items-center gap-2 md:gap-4">
                {onMenuClick && (
                    <button
                        onClick={onMenuClick}
                        className="p-2 -ml-2 text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg lg:hidden"
                        aria-label="Toggle menu"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                )}
                <Link to="/" className="flex items-center gap-2 group">
                    <img src={logo} alt="Logo" className="w-8 h-8 object-contain group-hover:rotate-12 transition-transform" />
                    <span className="text-xl font-bold text-gray-800 dark:text-white tracking-tight hidden sm:block">VitaCare</span>
                </Link>
            </div>

            <div className="flex items-center gap-4">
                <ThemeToggle />
                {user ? (
                    <div className="flex items-center gap-2 md:gap-4">
                        <div className="hidden md:flex flex-col items-end text-sm">
                            <span className="font-semibold text-gray-800 dark:text-slate-200">{user.firstName} {user.lastName}</span>
                            <span className="text-gray-500 dark:text-slate-500 text-xs">{user.role}</span>
                        </div>

                        <div className="h-9 w-9 md:h-10 md:w-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold border-2 border-primary-200 dark:border-primary-800">
                            {user.firstName[0]}{user.lastName[0]}
                        </div>

                        <Button variant="ghost" size="sm" onClick={handleLogout} className="text-gray-500 dark:text-slate-400 hover:text-danger-600 dark:hover:text-danger-400 p-2">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                        </Button>
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <Link to="/login" className="hidden sm:block">
                            <Button variant="ghost">Connexion</Button>
                        </Link>
                        <Link to="/register">
                            <Button>Inscription</Button>
                        </Link>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
