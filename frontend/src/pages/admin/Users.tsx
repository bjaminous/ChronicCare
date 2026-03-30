import React, { useEffect, useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import api from '../../services/api';

const UsersManagement: React.FC = () => {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState<any>(null);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/admin/users');
            setUsers(response.data);
        } catch (err) {
            console.error('Error fetching users:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (id: number) => {
        if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) return;
        try {
            await api.delete(`/admin/users/${id}`);
            fetchUsers();
        } catch (err) {
            alert('Erreur lors de la suppression');
        }
    };

    const filteredUsers = users.filter(u =>
        `${u.firstName} ${u.lastName} ${u.email}`.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Gestion des Utilisateurs</h1>
                    <p className="text-gray-600 dark:text-slate-400 mt-1">Créez, modifiez ou révoquez les accès au système.</p>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <div className="relative flex-grow md:w-64">
                        <Input
                            placeholder="Rechercher..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="rounded-full"
                        />
                    </div>
                    <Button onClick={() => { setCurrentUser(null); setIsModalOpen(true); }} className="flex-shrink-0">
                        Nouvel Utilisateur
                    </Button>
                </div>
            </div>

            <Card className="p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-slate-800/50 border-b border-gray-100 dark:border-slate-800">
                                <th className="px-6 py-4 text-xs font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest">Utilisateur</th>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest">Role</th>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest">Email</th>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest">Statut</th>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-slate-800">
                            {loading ? (
                                Array(6).fill(0).map((_, i) => <tr key={i} className="h-16 animate-pulse px-6 py-4 bg-white dark:bg-slate-900"></tr>)
                            ) : filteredUsers.length > 0 ? (
                                filteredUsers.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold border border-primary-200 dark:border-primary-800">
                                                    {user.firstName[0]}{user.lastName[0]}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-gray-800 dark:text-white">{user.firstName} {user.lastName}</p>
                                                    <p className="text-[11px] text-gray-400 dark:text-slate-500">ID: {user.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                         <td className="px-6 py-4">
                                             <span className={`px-2 py-1 rounded text-[10px] font-black tracking-tight ${user.role === 'ADMIN' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' :
                                                     user.role === 'MEDECIN' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400' :
                                                         'bg-secondary-100 dark:bg-secondary-900/30 text-secondary-700 dark:text-secondary-400'
                                                 }`}>
                                                 {user.role}
                                             </span>
                                         </td>
                                         <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400">{user.email}</td>
                                        <td className="px-6 py-4">
                                            <span className="flex items-center gap-1.5 text-xs text-green-600 font-medium">
                                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Actif
                                            </span>
                                        </td>
                                         <td className="px-6 py-4 text-right space-x-3">
                                             <button onClick={() => { setCurrentUser(user); setIsModalOpen(true); }} className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 text-sm font-bold">Éditer</button>
                                             <button onClick={() => handleDelete(user.id)} className="text-danger-600 dark:text-danger-400 hover:text-danger-800 dark:hover:text-danger-300 text-sm font-bold">Supprimer</button>
                                         </td>
                                    </tr>
                                ))
                            ) : (
                                 <tr>
                                     <td colSpan={5} className="px-6 py-12 text-center text-gray-500 dark:text-slate-500">Aucun utilisateur trouvé.</td>
                                 </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={currentUser ? "Modifier l'utilisateur" : "Nouvel Utilisateur"}
            >
                <form onSubmit={async (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const data = Object.fromEntries(formData.entries());
                    
                    try {
                        if (currentUser) {
                            await api.put(`/admin/users/${currentUser.id}`, data);
                        } else {
                            // Default password for new users if not provided
                            await api.post('/admin/users', { ...data, password: (data.password as string) || 'VitaCare2026!' });
                        }
                        setIsModalOpen(false);
                        fetchUsers();
                    } catch (err: any) {
                        alert(err.response?.data?.error || 'Erreur lors de l\'enregistrement');
                    }
                }} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Prénom" name="firstName" defaultValue={currentUser?.firstName} required />
                        <Input label="Nom" name="lastName" defaultValue={currentUser?.lastName} required />
                    </div>
                    <Input label="Email" name="email" type="email" defaultValue={currentUser?.email} required />
                    {!currentUser && <Input label="Mot de passe" name="password" type="password" placeholder="Par défaut: VitaCare2026!" />}
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 dark:text-slate-300">Rôle</label>
                        <select 
                            name="role" 
                            defaultValue={currentUser?.role || 'PATIENT'}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                        >
                            <option value="PATIENT">Patient</option>
                            <option value="MEDECIN">Médecin</option>
                            <option value="ADMIN">Administrateur</option>
                        </select>
                    </div>
                    <div className="flex justify-end gap-3 mt-8">
                        <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>Annuler</Button>
                        <Button type="submit">Enregistrer</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default UsersManagement;
