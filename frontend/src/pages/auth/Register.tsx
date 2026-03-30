import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../../logo.png';
import { useAuth } from '../../hooks/useAuth';
import { Role } from '../../types/user.types';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';

const Register: React.FC = () => {
    const [step, setStep] = useState(1);
    const [role, setRole] = useState<Role>(Role.PATIENT);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        firstName: '',
        lastName: '',
        phone: '',
        // Patient specific
        dateOfBirth: '',
        bloodType: '',
        // Medecin specific
        specialization: '',
        licenseNumber: '',
    });

    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const nextStep = () => {
        if (step === 1) {
            if (!formData.email || !formData.password || formData.password !== formData.confirmPassword) {
                setError(formData.password !== formData.confirmPassword ? 'Les mots de passe ne correspondent pas' : 'Veuillez remplir tous les champs');
                return;
            }
        }
        if (step === 2) {
            if (!formData.firstName || !formData.lastName) {
                setError('Veuillez remplir votre nom et prénom');
                return;
            }
        }
        setError(null);
        setStep(step + 1);
    };

    const prevStep = () => setStep(step - 1);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            const { confirmPassword, ...registerData } = formData;
            await register({ ...registerData, role } as any);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.error || 'Une erreur est survenue lors de l\'inscription');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-600 flex items-center justify-center p-4 py-12 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-white dark:bg-primary-900 opacity-5 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-secondary-300 dark:bg-secondary-900 opacity-5 rounded-full blur-3xl animate-pulse" />
            </div>

            <div className="w-full max-w-xl animate-fade-in-up relative z-10">
                <div className="text-center mb-10">
                    <Link to="/" className="inline-flex items-center gap-3 mb-6 bg-white bg-opacity-10 backdrop-blur-sm px-4 py-2 rounded-2xl border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300 group">
                        <div className="bg-white rounded-lg p-1 shadow-md group-hover:scale-110 transition-transform">
                            <img src={logo} alt="Logo" className="w-10 h-10 object-contain" />
                        </div>
                        <span className="text-2xl font-bold text-white tracking-tight">VitaCare</span>
                    </Link>
                    <h1 className="text-3xl font-extrabold text-white mb-8 tracking-wide">Créer votre compte</h1>

                    {/* Progress Stepper */}
                    <div className="flex justify-center items-center gap-4 mt-6">
                        {[1, 2, 3].map(i => (
                            <React.Fragment key={i}>
                                <div className="flex flex-col items-center">
                                    <div
                                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 font-bold border-2 ${step === i
                                            ? 'bg-white dark:bg-primary-500 text-primary-600 dark:text-white border-white dark:border-primary-500 shadow-lg scale-110 opacity-100'
                                            : step > i
                                                ? 'bg-primary-300 dark:bg-primary-700 text-white border-primary-300 dark:border-primary-700'
                                                : 'bg-white bg-opacity-20 text-white border-white border-opacity-30'
                                            }`}
                                    >
                                        {step > i ? '✓' : i}
                                    </div>
                                    <span className={`text-[10px] mt-2 font-bold uppercase tracking-widest text-white transition-opacity duration-300 ${step === i ? 'opacity-100' : 'opacity-40'}`}>
                                        {i === 1 ? 'Accès' : i === 2 ? 'Identité' : 'Détails Santé'}
                                    </span>
                                </div>
                                {i < 3 && (
                                    <div className={`h-0.5 w-12 rounded-full transition-all duration-500 mb-6 ${step > i ? 'bg-primary-300' : 'bg-white bg-opacity-20'}`} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                <Card className="glass p-10 rounded-3xl animate-fade-in border-white/20 dark:border-slate-800/20">
                    {error && (
                        <div className="bg-danger-50 dark:bg-danger-900/30 text-danger-700 dark:text-danger-400 p-4 rounded-xl mb-8 text-sm flex items-center gap-3 border border-danger-100 dark:border-danger-800 animate-shake">
                            <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {step === 1 && (
                            <div className="space-y-6 animate-fade-in">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                                    <span className="w-2 h-8 bg-primary-600 dark:bg-primary-400 rounded-full"></span>
                                    Choisissez votre rôle
                                </h3>
                                <div className="grid grid-cols-2 gap-4 p-1 bg-gray-100 dark:bg-slate-800/50 bg-opacity-50 rounded-2xl border border-gray-200 dark:border-slate-700">
                                    <button
                                        type="button"
                                        onClick={() => setRole(Role.PATIENT)}
                                        className={`py-3 text-sm font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${role === Role.PATIENT ? 'bg-white dark:bg-slate-700 text-primary-700 dark:text-primary-400 shadow-xl border border-primary-100 dark:border-slate-600 scale-[1.02]' : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200'}`}
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        Patient
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRole(Role.MEDECIN)}
                                        className={`py-3 text-sm font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${role === Role.MEDECIN ? 'bg-white dark:bg-slate-700 text-primary-700 dark:text-primary-400 shadow-xl border border-primary-100 dark:border-slate-600 scale-[1.02]' : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200'}`}
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                        </svg>
                                        Médecin
                                    </button>
                                </div>

                                <Input
                                    label="Adresse Email"
                                    name="email"
                                    type="email"
                                    placeholder="votre@email.com"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    className="bg-white bg-opacity-50"
                                />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input
                                        label="Mot de passe"
                                        name="password"
                                        type="password"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        required
                                        className="bg-white bg-opacity-50"
                                    />
                                    <Input
                                        label="Confirmation"
                                        name="confirmPassword"
                                        type="password"
                                        placeholder="••••••••"
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        required
                                        className="bg-white bg-opacity-50"
                                    />
                                </div>

                                <div className="pt-4">
                                    <Button type="button" onClick={nextStep} className="w-full py-4 text-lg font-bold shadow-lg">Continuer</Button>
                                </div>
                            </div>
                        )}

                         {step === 2 && (
                            <div className="space-y-6 animate-fade-in">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                                    <span className="w-2 h-8 bg-primary-600 dark:bg-primary-400 rounded-full"></span>
                                    Informations personnelles
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input
                                        label="Prénom"
                                        name="firstName"
                                        placeholder="Jean"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        required
                                        className="bg-white bg-opacity-50"
                                    />
                                    <Input
                                        label="Nom"
                                        name="lastName"
                                        placeholder="Dupont"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        required
                                        className="bg-white bg-opacity-50"
                                    />
                                </div>
                                <Input
                                    label="Numéro de téléphone"
                                    name="phone"
                                    placeholder="06 12 34 56 78"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="bg-white bg-opacity-50"
                                />

                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    <Button type="button" variant="outline" onClick={prevStep} className="py-4 font-bold">Retour</Button>
                                    <Button type="button" onClick={nextStep} className="py-4 font-bold shadow-lg">Suivant</Button>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-6 animate-fade-in">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                                    <span className="w-2 h-8 bg-primary-600 dark:bg-primary-400 rounded-full"></span>
                                    Détails professionnels & santé
                                </h3>
                                {role === Role.PATIENT ? (
                                    <>
                                        <Input
                                            label="Date de naissance"
                                            name="dateOfBirth"
                                            type="date"
                                            value={formData.dateOfBirth}
                                            onChange={handleInputChange}
                                            required
                                            className="bg-white bg-opacity-50"
                                        />
                                        <div className="space-y-2">
                                            <label className="label font-semibold text-gray-700 dark:text-slate-200">Groupe Sanguin</label>
                                            <select
                                                name="bloodType"
                                                value={formData.bloodType}
                                                onChange={handleInputChange}
                                                className="input bg-white dark:bg-slate-800 bg-opacity-50 dark:bg-opacity-50 py-3 rounded-xl border-gray-200 dark:border-slate-700 focus:bg-white dark:focus:bg-slate-700 transition-all font-medium text-gray-900 dark:text-white"
                                            >
                                                <option value="">Sélectionner</option>
                                                <option value="A+">A+</option>
                                                <option value="A-">A-</option>
                                                <option value="B+">B+</option>
                                                <option value="B-">B-</option>
                                                <option value="AB+">AB+</option>
                                                <option value="AB-">AB-</option>
                                                <option value="O+">O+</option>
                                                <option value="O-">O-</option>
                                            </select>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <Input
                                            label="Spécialisation médicale"
                                            name="specialization"
                                            placeholder="e.g. Cardiologue"
                                            value={formData.specialization}
                                            onChange={handleInputChange}
                                            required
                                            className="bg-white bg-opacity-50"
                                        />
                                        <Input
                                            label="Numéro de licence (RPPS)"
                                            name="licenseNumber"
                                            placeholder="123456789012"
                                            value={formData.licenseNumber}
                                            onChange={handleInputChange}
                                            required
                                            className="bg-white bg-opacity-50"
                                        />
                                    </>
                                )}

                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    <Button type="button" variant="outline" onClick={prevStep} className="py-4 font-bold">Retour</Button>
                                    <Button type="submit" isLoading={isLoading} className="py-4 font-bold shadow-lg">Finaliser</Button>
                                </div>
                            </div>
                        )}
                    </form>

                    <div className="mt-10 pt-8 border-t border-gray-200 dark:border-slate-800 border-opacity-40 text-center">
                                <p className="text-gray-600 dark:text-slate-400 font-medium">
                                    Déjà inscrit ?{' '}
                                    <Link to="/login" className="font-extrabold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 underline-offset-4 hover:underline transition-all">
                                        Connectez-vous
                                    </Link>
                                </p>
                            </div>
                </Card>

                <p className="text-center text-white text-sm mt-10 opacity-70 font-medium tracking-wide">
                    VitaCare &copy; {new Date().getFullYear()} — Tous droits réservés.
                </p>
            </div>
        </div>
    );
};

export default Register;
