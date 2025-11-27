# Restaurant Web Application - MVP

Site web complet pour restaurant français en Côte d'Ivoire avec réservations et commandes en ligne.

## 🚀 Technologies

- **Frontend** : React 18 + TypeScript + Vite
- **Backend** : NestJS + TypeScript
- **Base de données** : PostgreSQL
- **Containerisation** : Docker & Docker Compose

## 📋 Prérequis

- Docker Desktop installé
- Node.js 18+ (pour développement local optionnel)
- Git

## 🏃 Démarrage Rapide

### Avec Docker (Recommandé)

```bash
# Cloner le projet
git clone <repository-url>
cd Resto

# Démarrer tous les services
docker-compose up -d

# Voir les logs
docker-compose logs -f

# Arrêter les services
docker-compose down
```

### Accès aux Services

- **Frontend** : http://localhost:5173
- **Backend API** : http://localhost:3000/api
- **Swagger API Docs** : http://localhost:3000/api/docs
- **PostgreSQL** : localhost:5432

### Commandes Utiles

```bash
# Rebuild les containers
docker-compose up -d --build

# Voir les logs d'un service spécifique
docker-compose logs -f backend
docker-compose logs -f frontend

# Exécuter des commandes dans un container
docker-compose exec backend npm run migration:run
docker-compose exec frontend npm install

# Arrêter et supprimer les volumes
docker-compose down -v
```

## 🛠️ Développement Local (Sans Docker)

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Configurer .env avec vos paramètres
npm run start:dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Configurer .env avec vos paramètres
npm run dev
```

### Base de Données

Assurez-vous d'avoir PostgreSQL en cours d'exécution localement ou utilisez Docker uniquement pour la DB :

```bash
docker-compose up -d postgres
```

## 📁 Structure du Projet

```
Resto/
├── backend/          # API NestJS
├── frontend/         # Application React
├── docker-compose.yml
└── README.md
```

## 🔧 Configuration

### Variables d'Environnement

Voir les fichiers `.env.example` dans chaque dossier (backend et frontend).

## 📚 Documentation

- [Cahier des Charges](./IDEAS/CAHIER_DES_CHARGES.md)
- [MVP Présentation](./IDEAS/MVP_PRESENTATION.md)
- [Structure du Projet](./IDEAS/STRUCTURE_PROJET.md)

## 🧪 Tests

```bash
# Backend
cd backend
npm run test

# Frontend
cd frontend
npm run test
```

## 📝 Scripts Disponibles

### Backend
- `npm run start:dev` - Démarrage en mode développement
- `npm run build` - Build de production
- `npm run test` - Exécuter les tests
- `npm run migration:run` - Exécuter les migrations

### Frontend
- `npm run dev` - Démarrage en mode développement
- `npm run build` - Build de production
- `npm run preview` - Prévisualiser le build de production

## 🤝 Contribution

1. Créer une branche pour votre fonctionnalité
2. Committer vos changements
3. Pousser vers la branche
4. Ouvrir une Pull Request

## 📄 Licence

[À définir]

# template-resto
