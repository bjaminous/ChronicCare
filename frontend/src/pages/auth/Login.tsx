import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../../logo.png';
import { useAuth } from '../../hooks/useAuth';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            setError('Veuillez remplir tous les champs');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            await login({ email, password });
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.error || 'Identifiants invalides');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-600 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white dark:bg-primary-900 opacity-10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary-300 dark:bg-secondary-900 opacity-10 rounded-full blur-3xl animate-pulse" />
            </div>

            <div className="w-full max-w-md animate-fade-in-up relative z-10">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center p-2 bg-white bg-opacity-20 backdrop-blur-md rounded-2xl shadow-xl mb-6 border border-white border-opacity-30">
                        <img src={logo} alt="Logo" className="w-16 h-16 object-contain" />
                    </div>
                    <h1 className="text-4xl font-extrabold text-white tracking-tight drop-shadow-md">VitaCare</h1>
                    <p className="text-primary-50 mt-3 font-medium opacity-90">Votre santé, notre priorité au quotidien</p>
                </div>

                <Card className="glass p-8 rounded-3xl animate-fade-in border-white/20 dark:border-slate-800/20">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-8 flex items-center gap-3">
                        <span className="w-8 h-1 bg-primary-600 dark:bg-primary-400 rounded-full"></span>
                        Connexion
                    </h2>

                    {error && (
                        <div className="bg-danger-50 dark:bg-danger-900/30 text-danger-700 dark:text-danger-400 p-4 rounded-xl mb-8 text-sm flex items-center gap-3 border border-danger-100 dark:border-danger-800 transition-all duration-300">
                            <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Adresse Email"
                            type="email"
                            placeholder="votre@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="bg-white bg-opacity-50 border-gray-200 focus:bg-white transition-all duration-200"
                        />

                        <div className="space-y-1">
                            <div className="flex justify-between items-center mb-1">
                                <label className="label mb-0 text-gray-700 dark:text-slate-200 font-semibold">Mot de passe</label>
                                <Link to="/forgot-password" className="text-sm font-bold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                                    Oublié ?
                                </Link>
                            </div>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="bg-white bg-opacity-50 border-gray-200 focus:bg-white transition-all duration-200"
                            />
                        </div>

                        <div className="pt-2">
                            <Button
                                type="submit"
                                className="w-full py-4 text-lg font-bold shadow-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                                isLoading={isLoading}
                            >
                                Se connecter
                            </Button>
                        </div>
                    </form>

                    <div className="mt-10 pt-8 border-t border-gray-200 dark:border-slate-800 border-opacity-40 text-center">
                        <p className="text-gray-600 dark:text-slate-400">
                            Pas encore de compte ?{' '}
                            <Link to="/register" className="font-extrabold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 underline-offset-4 hover:underline transition-all">
                                Inscrivez-vous
                            </Link>
                        </p>
                    </div>
                </Card>

                <p className="text-center text-white text-sm mt-10 opacity-70 font-medium tracking-wide">
                    &copy; {new Date().getFullYear()} VitaCare. Environnement sécurisé SSL.
                </p>
            </div>
        </div>
    );
};

export default Login;
