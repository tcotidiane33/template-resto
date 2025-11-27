# Guide de Démarrage Rapide

## 🚀 Démarrage avec Docker (Recommandé)

### Prérequis
- Docker Desktop installé et en cours d'exécution
- Git

### Étapes

1. **Cloner le projet** (si applicable)
```bash
cd Resto
```

2. **Démarrer tous les services**
```bash
docker-compose up -d
```

3. **Vérifier que tout fonctionne**
```bash
# Voir les logs
docker-compose logs -f

# Vérifier les services
docker-compose ps
```

4. **Accéder aux services**
- Frontend : http://localhost:5173
- Backend API : http://localhost:3000/api
- Swagger Docs : http://localhost:3000/api/docs
- PostgreSQL : localhost:5432

### Commandes Utiles

```bash
# Arrêter les services
docker-compose down

# Rebuild les containers
docker-compose up -d --build

# Voir les logs d'un service spécifique
docker-compose logs -f backend
docker-compose logs -f frontend

# Exécuter une commande dans un container
docker-compose exec backend npm run migration:run
```

## 🛠️ Développement Local (Sans Docker)

### Backend

```bash
cd backend
npm install

# Créer le fichier .env
cp .env.example .env
# Éditer .env avec vos paramètres

# Démarrer PostgreSQL (ou utiliser Docker)
docker-compose up -d postgres

# Démarrer le backend
npm run start:dev
```

### Frontend

```bash
cd frontend
npm install

# Créer le fichier .env
cp .env.example .env

# Démarrer le frontend
npm run dev
```

## 📝 Première Utilisation

1. **Créer un compte admin** (via l'API ou directement en base de données)
2. **Ajouter des catégories et produits** via le panel admin (à implémenter)
3. **Tester les fonctionnalités** :
   - Inscription/Connexion
   - Navigation du menu
   - Réservation
   - Commande

## 🔧 Configuration

### Variables d'Environnement Backend

Voir `backend/.env.example`

### Variables d'Environnement Frontend

Voir `frontend/.env.example`

## 🐛 Dépannage

### Le backend ne démarre pas
- Vérifier que PostgreSQL est en cours d'exécution
- Vérifier les variables d'environnement dans `.env`
- Vérifier les logs : `docker-compose logs backend`

### Le frontend ne se connecte pas à l'API
- Vérifier que `VITE_API_URL` dans `.env` est correct
- Vérifier que le backend est en cours d'exécution
- Vérifier les CORS dans le backend

### Erreurs de base de données
- Vérifier que PostgreSQL est accessible
- Vérifier les credentials dans `.env`
- Vérifier les migrations : `npm run migration:run`

## 📚 Documentation

- [Cahier des Charges](./IDEAS/CAHIER_DES_CHARGES.md)
- [MVP Présentation](./IDEAS/MVP_PRESENTATION.md)
- [Structure du Projet](./IDEAS/STRUCTURE_PROJET.md)

