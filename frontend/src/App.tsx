import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { AuthProvider } from './contexts/AuthContext';
import { Role } from './types/user.types';

// Layout
import Layout from './Layout';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import Home from './pages/Home';

// Patient Pages
import PatientDashboard from './pages/patient/Dashboard';
import Constantes from './pages/patient/Constantes';
import Graphiques from './pages/patient/Graphiques';
import Messages from './pages/patient/Messages';
import RendezVousPage from './pages/patient/RendezVous';
import PatientChatbot from './pages/patient/Chatbot';
import PatientOrdonnances from './pages/patient/Ordonnances';

// Medecin Pages
import MedecinDashboard from './pages/medecin/Dashboard';
import PatientsList from './pages/medecin/Patients';
import AlertesList from './pages/medecin/Alertes';
import Agenda from './pages/medecin/Agenda';
import DossierPatient from './pages/medecin/DossierPatient';
import ConsulterPatient from './pages/medecin/ConsulterPatient';
import MedecinMessages from './pages/medecin/Messages';
import MedecinChatbot from './pages/medecin/Chatbot';
import Assistant from './pages/Support/Assistant';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import UsersManagement from './pages/admin/Users';
import LogsViewer from './pages/admin/Logs';
import AdminLogin from './pages/admin/auth/AdminLogin';
import AdminRegister from './pages/admin/auth/AdminRegister';

// Redirect helper
const DashboardRouter: React.FC = () => {
    const { user } = useAuth();

    if (user?.role === Role.MEDECIN) return <MedecinDashboard />;
    if (user?.role === Role.ADMIN) return <AdminDashboard />;
    return <PatientDashboard />;
};

// Protected Route Wrapper
const ProtectedRoute: React.FC<{ children: React.ReactElement; allowedRoles?: Role[] }> = ({
    children,
    allowedRoles
}) => {
    const { user, isAuthenticated, loading } = useAuth();

    if (loading) return (
        <div className="h-screen w-screen flex items-center justify-center bg-primary-50">
            <div className="loading h-12 w-12 text-primary-600">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            </div>
        </div>
    );

    if (!isAuthenticated) return <Navigate to="/login" />;

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        return <Navigate to="/dashboard" />;
    }

    return <Layout>{children}</Layout>;
};

const App: React.FC = () => {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />

                    {/* Admin Auth Routes */}
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin/register" element={<AdminRegister />} />

                    <Route path="/dashboard" element={
                        <ProtectedRoute>
                            <DashboardRouter />
                        </ProtectedRoute>
                    } />

                    {/* Patient Routes */}
                    <Route path="/constantes" element={
                        <ProtectedRoute allowedRoles={[Role.PATIENT]}>
                            <Constantes />
                        </ProtectedRoute>
                    } />
                    <Route path="/graphiques" element={
                        <ProtectedRoute allowedRoles={[Role.PATIENT]}>
                            <Graphiques />
                        </ProtectedRoute>
                    } />
                    <Route path="/ordonnances" element={
                        <ProtectedRoute allowedRoles={[Role.PATIENT]}>
                            <PatientOrdonnances />
                        </ProtectedRoute>
                    } />

                    {/* Shared/Patient Routes */}
                    <Route path="/messages" element={
                        <ProtectedRoute allowedRoles={[Role.PATIENT]}>
                            <Messages />
                        </ProtectedRoute>
                    } />
                    <Route path="/medecin/messages" element={
                        <ProtectedRoute allowedRoles={[Role.MEDECIN]}>
                            <MedecinMessages />
                        </ProtectedRoute>
                    } />
                    <Route path="/rendez-vous" element={
                        <ProtectedRoute allowedRoles={[Role.PATIENT]}>
                            <RendezVousPage />
                        </ProtectedRoute>
                    } />
                    <Route path="/glossaire" element={
                        <ProtectedRoute allowedRoles={[Role.PATIENT]}>
                            <PatientChatbot />
                        </ProtectedRoute>
                    } />

                    {/* Medecin Routes */}
                    <Route path="/medecin/patients" element={
                        <ProtectedRoute allowedRoles={[Role.MEDECIN]}>
                            <PatientsList />
                        </ProtectedRoute>
                    } />
                    <Route path="/medecin/patients/:id" element={
                        <ProtectedRoute allowedRoles={[Role.MEDECIN]}>
                            <DossierPatient />
                        </ProtectedRoute>
                    } />
                    <Route path="/medecin/patients/:id/consulter" element={
                        <ProtectedRoute allowedRoles={[Role.MEDECIN]}>
                            <ConsulterPatient />
                        </ProtectedRoute>
                    } />
                    <Route path="/medecin/alertes" element={
                        <ProtectedRoute allowedRoles={[Role.MEDECIN]}>
                            <AlertesList />
                        </ProtectedRoute>
                    } />
                    <Route path="/medecin/agenda" element={
                        <ProtectedRoute allowedRoles={[Role.MEDECIN]}>
                            <Agenda />
                        </ProtectedRoute>
                    } />
                    <Route path="/medecin/glossaire" element={
                        <ProtectedRoute allowedRoles={[Role.MEDECIN]}>
                            <MedecinChatbot />
                        </ProtectedRoute>
                    } />

                    {/* Shared Routes */}
                    <Route path="/support" element={
                        <ProtectedRoute>
                            <Assistant />
                        </ProtectedRoute>
                    } />

                    {/* Admin Routes */}
                    <Route path="/admin/users" element={
                        <ProtectedRoute allowedRoles={[Role.ADMIN]}>
                            <UsersManagement />
                        </ProtectedRoute>
                    } />
                    <Route path="/admin/logs" element={
                        <ProtectedRoute allowedRoles={[Role.ADMIN]}>
                            <LogsViewer />
                        </ProtectedRoute>
                    } />

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
};

export default App;
