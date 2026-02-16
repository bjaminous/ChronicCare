import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../logo.png';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';
import { authService } from '../../services/authService';

const ForgotPassword: React.FC = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setIsLoading(true);
        setError(null);

        try {
            await authService.forgotPassword(email);
            setIsSubmitted(true);
        } catch (err: any) {
            setError(err.response?.data?.error || 'Une erreur est survenue');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-600 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white opacity-10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary-300 opacity-10 rounded-full blur-3xl animate-pulse" />
            </div>

            <div className="w-full max-w-md animate-fade-in-up relative z-10">
                <div className="text-center mb-10">
                    <Link to="/login" className="inline-block mb-6 bg-white bg-opacity-10 backdrop-blur-md p-2 rounded-2xl border border-white border-opacity-30 hover:bg-opacity-20 transition-all duration-300 group">
                        <div className="bg-white rounded-lg p-1 shadow-md group-hover:scale-110 transition-transform">
                            <img src={logo} alt="Logo" className="w-12 h-12 object-contain" />
                        </div>
                    </Link>
                    <h1 className="text-3xl font-extrabold text-white tracking-tight drop-shadow-md">Accès oublié ?</h1>
                    <p className="text-primary-50 mt-3 font-medium opacity-90 italic">Récupérez votre compte en quelques secondes</p>
                </div>

                <Card className="glass p-8 rounded-3xl animate-fade-in min-h-[400px] flex flex-col justify-center">
                    {!isSubmitted ? (
                        <>
                            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                                <span className="w-8 h-1 bg-primary-600 rounded-full"></span>
                                Réinitialisation
                            </h2>

                            {error && (
                                <div className="bg-danger-50 text-danger-700 p-4 rounded-xl mb-6 text-sm border border-danger-100 animate-shake">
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
                                    helperText="Un lien sécurisé vous sera envoyé par email."
                                    className="bg-white bg-opacity-50 border-gray-200 focus:bg-white transition-all duration-200"
                                />

                                <Button
                                    type="submit"
                                    className="w-full py-4 text-lg font-bold shadow-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                                    isLoading={isLoading}
                                >
                                    Envoyer le lien
                                </Button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center py-6 animate-fade-in">
                            <div className="w-20 h-20 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-inner transform rotate-12 scale-110">
                                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-4 tracking-tight">Email envoyé !</h3>
                            <p className="text-gray-600 mb-10 leading-relaxed">
                                Consultez votre boîte mail <span className="font-bold text-primary-700">{email}</span> pour accéder aux instructions.
                            </p>
                            <Link to="/login">
                                <Button variant="outline" className="w-full py-4 font-bold border-2">Retour à la connexion</Button>
                            </Link>
                        </div>
                    )}

                    <div className="mt-10 pt-8 border-t border-gray-200 border-opacity-40 text-center">
                        <Link to="/login" className="text-sm font-extrabold text-primary-600 hover:text-primary-700 transition-all flex items-center justify-center gap-2 group">
                            <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Retour à la connexion
                        </Link>
                    </div>
                </Card>

                <p className="text-center text-white text-sm mt-10 opacity-70 font-medium tracking-wide">
                    &copy; {new Date().getFullYear()} ChronicCare. Soutien technique disponible 24/7.
                </p>
            </div>
        </div>
    );
};

export default ForgotPassword;
