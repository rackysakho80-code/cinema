# CinéBook — Frontend + Backend reliés

Ce dossier contient les deux projets désormais connectés :

- `backend/` : API NestJS (auth, films, séances, réservations, paiements, admin)
- `frontend/` : Interface React + Vite + TypeScript

## Ce qui a été fait pour relier les deux projets

### Backend (`backend/`)
- **CORS activé** (`src/main.ts`) pour autoriser les appels depuis le frontend (Vite).
- **ValidationPipe global** ajouté pour que les DTO (ex: `CreateBookingDto`) soient bien validés.
- **`.env` corrigé** (il y avait un `JWT_EXPIRES` en double) + ajout de `JWT_SECRET` et `PORT=3002`.
- `AuthModule` / `JwtStrategy` lisent maintenant `JWT_SECRET` / `JWT_EXPIRES` depuis `.env` au lieu d'une valeur codée en dur.

### Frontend (`frontend/`)
Tous les fichiers vides (stubs) ont été implémentés pour appeler l'API réelle :

- `src/services/api.ts` : instance Axios pointant vers `http://localhost:3002` (configurable via `VITE_API_URL` dans `.env`), avec injection automatique du token JWT et déconnexion auto en cas de 401.
- `src/context/AuthContext.tsx` : gestion de la session (login / register / logout), persistée en `localStorage`.
- `src/features/user/*` : appels `/auth/register`, `/auth/login`.
- `src/features/movies/*` : appels `/movies`, `/movies/:id/showtimes`.
- `src/features/reservations/*` : appels `/showtimes/:id`, `/bookings`, `/bookings/me`, `/bookings/:id`, `/payments`.
- `src/features/admin/*` : appel `/admin/stats` (utilisé sur le Dashboard).
- Les pages `Login`, `Register`, `FilmsPage`, `SeancesPage`, `ReservationPage`, `PaiementPage`, `TicketPage`, `Reservations`, `Tickets`, `DashboardHome` utilisent maintenant les vraies données du backend au lieu des données mockées / `localStorage`.
- **Nouveau** : `src/router/ProtectedRoute.tsx` redirige vers `/auth/login` si l'utilisateur n'est pas connecté (nécessaire car plusieurs routes du backend exigent un JWT : séances d'un film, réservation, paiement, ticket, dashboard).
- **Nouveau** : le `Navbar` affiche l'état de connexion (nom d'utilisateur + bouton Déconnexion).
- `axios` ajouté aux dépendances de `package.json` (il était utilisé mais jamais déclaré).
- Le composant `Button` avait un bug : la prop `disabled` n'était jamais réellement appliquée au bouton HTML — corrigé.

## Lancer le projet en local

### 1. Base de données
Le backend utilise MySQL (`database: cinebook`, TypeORM en mode `synchronize: true`, donc les tables se créent automatiquement). Assure-toi d'avoir un serveur MySQL local avec un utilisateur `root` sans mot de passe (ou modifie `backend/.env` et `backend/src/app.module.ts` selon ta config).

### 2. Backend
```bash
cd backend
npm install
npm run start:dev
```
L'API démarre sur **http://localhost:3002**.

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
Le frontend démarre sur **http://localhost:5173** (par défaut Vite) et appelle l'API via `VITE_API_URL` (déjà configuré sur `http://localhost:3002` dans `frontend/.env`).

## Parcours utilisateur
1. `/auth/register` puis `/auth/login` → connexion réelle (JWT stocké en localStorage).
2. `/films` → liste des films depuis la base.
3. `/films/:id` → séances du film (nécessite d'être connecté).
4. `/reservation/:id` → choix des sièges → crée une réservation (`POST /bookings`).
5. `/paiement` → choix du moyen de paiement → `POST /payments`.
6. `/ticket/:id` → billet numérique avec QR code, statut de paiement inclus.
7. `/dashboard`, `/dashboard/reservations`, `/dashboard/tickets` → données réelles de l'utilisateur connecté + statistiques globales (`/admin/stats`).

## Limites connues / points à surveiller
- Les routes `movies/:id/showtimes` et `showtimes/:id` sont protégées par JWT côté backend : un visiteur non connecté ne peut donc pas voir les séances tant qu'il ne s'est pas connecté (redirection automatique gérée par `ProtectedRoute`).
- La création de films/salles/séances n'a pas d'interface admin dédiée côté frontend (à faire si besoin) — pour l'instant, il faut passer par Postman/Insomnia sur `POST /movies`, `POST /rooms`, `POST /showtimes`.
- Le format des sièges d'une `Room` (`seats: json`) n'est pas figé côté backend. Le frontend gère les deux cas : soit `seats` est un tableau de codes (`["A1","A2",...]`), soit il n'est pas exploitable et une grille par défaut de 8 rangées x 12 sièges est générée.
