# ChronicCare 🏥

Une plateforme complète et professionnelle pour le suivi des patients chroniques et la gestion des constantes de santé.

## 🚀 Fonctionnalités

### 👤 Pour les Patients
- **Tableau de bord** : Vue d'ensemble des dernières constantes et alertes.
- **Saisie des Constantes** : Enregistrement de la tension, glycémie, BPM, poids, SpO2.
- **Analyses Graphiques** : Visualisation des tendances de santé via Recharts.
- **Messages** : Communication sécurisée avec le médecin traitant.
- **Agenda** : Gestion des rendez-vous médicaux.

### 🩺 Pour les Médecins
- **Dashboard Priorisé** : Focus sur les alertes critiques et l'agenda du jour.
- **Gestion de la Patientèle** : Liste des patients assignés avec accès simplifié aux dossiers.
- **Centre d'Alertes** : Surveillance automatique des constantes hors-seuils.
- **Agenda Médical** : Gestion des consultations.

### ⚙️ Pour les Administrateurs
- **Console Globale** : Statistiques d'utilisation système.
- **Gestion Utilisateurs** : CRUD complet des comptes (Admin, Médecin, Patient).
- **Journaux Système** : Visualisation technique des logs backend.

## 🛠 Tech Stack

- **Frontend** : React.js, TypeScript, Vite, Tailwind CSS, Recharts, Axios.
- **Backend** : Node.js, Express.js, TypeScript, Prisma ORM, JWT.
- **Base de données** : MySQL.

## 📦 Installation & Démarrage

### Prérequis
- Node.js (v16+)
- MySQL
- npm ou yarn

### 1. Configuration de la base de données
Créez une base de données MySQL nommée `chronic_care`.

### 2. Backend
```bash
cd backend
npm install
# Créez un fichier .env basé sur l'exemple
npx prisma migrate dev --name init
npm run dev
```

### 3. Frontend
```bash
cd frontend
npm install
# Créez un fichier .env avec VITE_API_URL=http://localhost:5000/api
npm run dev
```

## 🔒 Sécurité
- Authentification via **JWT** (JSON Web Tokens).
- Hachage des mots de passe avec **bcrypt**.
- Middleware de **Role-Based Access Control (RBAC)**.
- Protection contre les injections SQL via Prisma.

## 🎨 Design
L'application utilise une palette **Soft Green / Emerald** pour un rendu professionnel et apaisant, conforme aux standards des interfaces médicales modernes.
