# Resto-Connect — Frontend React

Interface utilisateur pour l'application de gestion du restaurant universitaire.

## Stack

- **React 18** + React Router v6
- **Axios** pour les appels API
- **Recharts** pour les graphiques admin
- **qrcode.react** pour l'affichage des QR Codes
- **react-hot-toast** pour les notifications
- **date-fns** pour la gestion des dates

## Installation

```bash
npm install
```

## Configuration

Copiez `.env.example` en `.env` et ajustez l'URL de l'API :

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Lancement

```bash
npm start
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000).

## Build production

```bash
npm run build
```

## Structure

```
src/
├── api/           # Client Axios + endpoints
├── context/       # AuthContext (JWT)
├── components/    # Composants UI réutilisables
└── pages/
    ├── auth/      # Login / Register / Forgot password
    ├── student/   # Dashboard, Menus, Réservation, QR Code, Compte
    └── admin/     # Dashboard, Étudiants, Menus, Réservations, Finances, Scanner
```

## Rôles

| Rôle | Redirection après login |
|------|------------------------|
| `student` | `/dashboard` |
| `admin` | `/admin` |

## API attendue

Le backend doit exposer les routes suivantes sur `/api` :

| Méthode | Route | Description |
|---------|-------|-------------|
| POST | `/auth/login` | Connexion |
| POST | `/auth/register` | Inscription |
| POST | `/auth/forgot-password` | Mot de passe oublié |
| GET | `/auth/me` | Profil connecté |
| GET | `/menus` | Liste des menus |
| GET | `/menus/today` | Menu du jour |
| GET | `/menus/week` | Menu de la semaine |
| POST | `/menus` | Créer un menu (admin) |
| PUT | `/menus/:id` | Modifier un menu (admin) |
| DELETE | `/menus/:id` | Supprimer un menu (admin) |
| GET | `/reservations` | Toutes les réservations (admin) |
| GET | `/reservations/mine` | Mes réservations (étudiant) |
| POST | `/reservations` | Créer une réservation |
| PATCH | `/reservations/:id/cancel` | Annuler |
| POST | `/reservations/validate` | Valider par QR token (admin) |
| GET | `/users` | Liste étudiants (admin) |
| PATCH | `/users/:id/toggle-active` | Activer/désactiver |
| POST | `/users/:id/recharge` | Recharger solde |
| GET | `/users/me/balance` | Mon solde |
| GET | `/users/me/transactions` | Mes transactions |
| GET | `/stats/dashboard` | Stats admin |
| GET | `/stats/frequency` | Fréquentation |

## Membres du projet

- Dhaker Bouzid
- Mohamed Abdelbaki
- Mouhib Benzina
- Mohamed Salah Hannechi
