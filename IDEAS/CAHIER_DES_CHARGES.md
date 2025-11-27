# Cahier des Charges - Site Web Restaurant Français en Côte d'Ivoire

## 1. Contexte et Objectifs

### 1.1 Présentation du Projet
- **Client** : Restaurant français s'installant en Côte d'Ivoire
- **Objectif** : Développer une présence digitale complète avec site vitrine, application web et fonctionnalités avancées de commande
- **Cible** : Clientèle locale et expatriée en Côte d'Ivoire

### 1.2 Objectifs Business
- Présenter l'établissement et son concept culinaire français
- Attirer et fidéliser la clientèle
- Permettre la réservation de tables en ligne
- Faciliter la commande en ligne (livraison et à emporter)
- Gérer les menus et promotions
- Optimiser l'expérience client

---

## 2. Architecture Technique

### 2.1 Stack Technologique
- **Frontend** : React avec TypeScript
- **Backend** : NestJS (Node.js)
- **Base de données** : PostgreSQL
- **Déploiement** : À définir (AWS, Vercel, DigitalOcean, etc.)

### 2.2 Architecture Générale
```
┌─────────────────┐
│   React + TS    │  Frontend (Client)
│   (Web App)     │
└────────┬────────┘
         │
         │ HTTP/REST API
         │
┌────────▼────────┐
│    NestJS       │  Backend (API)
│   (Server)      │
└────────┬────────┘
         │
         │ SQL
         │
┌────────▼────────┐
│   PostgreSQL    │  Base de données
└─────────────────┘
```

---

## 3. Phase 1 : Site Web Vitrine

### 3.1 Objectifs
Présenter le restaurant, son histoire, ses valeurs, son menu et ses informations pratiques.

### 3.2 Pages Requises

#### 3.2.1 Page d'Accueil
- **Hero Section** : Image/vidéo du restaurant, slogan accrocheur
- **Section "À Propos"** : Histoire du restaurant, concept, chef
- **Section "Spécialités"** : Aperçu des plats phares avec images
- **Section "Actualités"** : Dernières nouvelles, événements
- **Section "Contact Rapide"** : Téléphone, adresse, heures d'ouverture
- **Call-to-Action** : Boutons "Réserver une table" et "Voir le menu"

#### 3.2.2 Page Menu
- **Affichage des catégories** : Entrées, Plats, Desserts, Boissons
- **Cartes produits** : Image, nom, description, prix (en FCFA)
- **Filtres** : Par catégorie, par prix, végétarien, etc.
- **Recherche** : Barre de recherche pour trouver un plat
- **Note** : Possibilité d'ajouter des notes/allergènes

#### 3.2.3 Page À Propos
- **Histoire du restaurant** : Origine, concept, valeurs
- **Équipe** : Présentation du chef et de l'équipe
- **Philosophie culinaire** : Approche, produits utilisés
- **Galerie photos** : Photos du restaurant, des plats, événements

#### 3.2.4 Page Contact
- **Informations de contact** :
  - Adresse complète
  - Téléphone (fixe et mobile)
  - Email
  - Réseaux sociaux
- **Formulaire de contact** : Nom, email, sujet, message
- **Carte interactive** : Google Maps ou OpenStreetMap
- **Horaires d'ouverture** : Jours et heures avec gestion des jours fériés

#### 3.2.5 Page Réservation
- **Formulaire de réservation** :
  - Date et heure souhaitées
  - Nombre de personnes
  - Nom, prénom, téléphone, email
  - Message spécial (anniversaire, allergie, etc.)
- **Calendrier** : Sélection visuelle de la date
- **Disponibilité** : Vérification en temps réel des créneaux disponibles
- **Confirmation** : Email de confirmation automatique

#### 3.2.6 Page Événements/Actualités
- **Liste des événements** : Soirées thématiques, concerts, etc.
- **Blog/Actualités** : Articles sur la cuisine, recettes, actualités
- **Newsletter** : Inscription à la newsletter

### 3.3 Fonctionnalités Techniques

#### 3.3.1 Responsive Design
- **Mobile First** : Optimisation pour smartphones
- **Tablette** : Adaptation pour tablettes
- **Desktop** : Expérience optimale sur ordinateur
- **Breakpoints** : 320px, 768px, 1024px, 1440px

#### 3.3.2 Performance
- **Temps de chargement** : < 3 secondes
- **Images optimisées** : Lazy loading, formats WebP
- **SEO** : Meta tags, sitemap, robots.txt
- **Accessibilité** : WCAG 2.1 niveau AA

#### 3.3.3 Multilingue (Optionnel)
- **Langues** : Français (par défaut), Anglais
- **Gestion** : i18n avec react-i18next

---

## 4. Phase 2 : Web Application

### 4.1 Objectifs
Transformer le site vitrine en application web interactive avec authentification et gestion de compte utilisateur.

### 4.2 Fonctionnalités Utilisateur

#### 4.2.1 Authentification
- **Inscription** :
  - Nom, prénom, email, téléphone, mot de passe
  - Validation email
  - Conditions générales d'utilisation
- **Connexion** :
  - Email/mot de passe
  - "Se souvenir de moi"
  - Mot de passe oublié
- **Gestion de compte** :
  - Profil utilisateur (modification des informations)
  - Historique des commandes
  - Historique des réservations
  - Adresses de livraison enregistrées
  - Préférences (allergies, régimes alimentaires)

#### 4.2.2 Panier et Favoris
- **Panier** : Ajout/suppression de produits, modification des quantités
- **Favoris** : Sauvegarde des plats préférés
- **Listes** : Création de listes personnalisées (ex: "Menu du dimanche")

### 4.3 Backend - API REST

#### 4.3.1 Endpoints Utilisateurs
```
POST   /api/auth/register          - Inscription
POST   /api/auth/login             - Connexion
POST   /api/auth/logout            - Déconnexion
POST   /api/auth/refresh          - Rafraîchir le token
POST   /api/auth/forgot-password   - Mot de passe oublié
PUT    /api/users/profile          - Modifier le profil
GET    /api/users/profile          - Obtenir le profil
```

#### 4.3.2 Endpoints Produits/Menu
```
GET    /api/menu                   - Liste complète du menu
GET    /api/menu/:id               - Détails d'un produit
GET    /api/menu/categories        - Liste des catégories
GET    /api/menu/search            - Recherche de produits
```

#### 4.3.3 Endpoints Réservations
```
POST   /api/reservations           - Créer une réservation
GET    /api/reservations           - Liste des réservations (user)
GET    /api/reservations/:id       - Détails d'une réservation
PUT    /api/reservations/:id       - Modifier une réservation
DELETE /api/reservations/:id       - Annuler une réservation
GET    /api/reservations/availability - Vérifier disponibilité
```

#### 4.3.4 Endpoints Panier
```
POST   /api/cart                   - Ajouter au panier
GET    /api/cart                   - Obtenir le panier
PUT    /api/cart/:itemId           - Modifier un item
DELETE /api/cart/:itemId           - Supprimer un item
DELETE /api/cart                   - Vider le panier
```

---

## 5. Phase 3 : Fonctionnalités Avancées

### 5.1 Système de Commande en Ligne

#### 5.1.1 Types de Commande
- **Livraison** : Commande à domicile
- **À emporter** : Commande à récupérer au restaurant
- **Sur place** : Commande depuis la table (QR code)

#### 5.1.2 Processus de Commande
1. **Sélection des produits** : Menu avec panier
2. **Personnalisation** : Options, notes spéciales, allergènes
3. **Vérification** : Récapitulatif de la commande
4. **Paiement** :
   - Carte bancaire (Stripe, PayPal, ou solution locale)
   - Mobile Money (Orange Money, MTN Mobile Money)
   - Espèces (à la livraison/récupération)
5. **Confirmation** : Email/SMS avec numéro de commande
6. **Suivi** : Statut en temps réel (En préparation, Prête, En livraison, Livrée)

#### 5.1.3 Gestion des Zones de Livraison
- **Définition des zones** : Carte avec zones de livraison
- **Frais de livraison** : Par zone ou distance
- **Délais estimés** : Temps de préparation + livraison
- **Horaires de livraison** : Disponibilité selon les créneaux

### 5.2 Backend - API Commandes

#### 5.2.1 Endpoints Commandes
```
POST   /api/orders                 - Créer une commande
GET    /api/orders                 - Liste des commandes (user)
GET    /api/orders/:id             - Détails d'une commande
PUT    /api/orders/:id/status      - Mettre à jour le statut
POST   /api/orders/:id/cancel     - Annuler une commande
GET    /api/orders/tracking/:id   - Suivi de commande
```

#### 5.2.2 Endpoints Paiement
```
POST   /api/payments/intent        - Créer une intention de paiement
POST   /api/payments/confirm       - Confirmer un paiement
GET    /api/payments/:id           - Statut d'un paiement
```

#### 5.2.3 Endpoints Livraison
```
GET    /api/delivery/zones         - Zones de livraison
POST   /api/delivery/estimate      - Estimation frais/délai
GET    /api/delivery/tracking/:id  - Suivi livraison
```

### 5.3 Panel Administrateur

#### 5.3.1 Gestion des Commandes
- **Dashboard** : Vue d'ensemble des commandes du jour
- **Liste des commandes** : Filtres par statut, date, type
- **Détails commande** : Informations complètes, modification du statut
- **Notifications** : Alertes nouvelles commandes

#### 5.3.2 Gestion du Menu
- **CRUD Produits** : Créer, modifier, supprimer des produits
- **Gestion des catégories** : Organisation du menu
- **Gestion des stocks** : Disponibilité des produits
- **Promotions** : Création et gestion des offres spéciales

#### 5.3.3 Gestion des Réservations
- **Calendrier** : Vue calendrier des réservations
- **Liste** : Toutes les réservations avec filtres
- **Modification** : Changer date/heure/nombre de personnes
- **Confirmation/Annulation** : Gestion manuelle

#### 5.3.4 Gestion des Utilisateurs
- **Liste des clients** : Tous les utilisateurs inscrits
- **Détails client** : Historique commandes/réservations
- **Statistiques** : Clients fidèles, fréquentation

#### 5.3.5 Statistiques et Rapports
- **Ventes** : Chiffre d'affaires par période
- **Produits populaires** : Meilleures ventes
- **Heures de pointe** : Analyse de la fréquentation
- **Export** : CSV/PDF des rapports

### 5.4 Backend - API Admin

#### 5.4.1 Endpoints Admin - Commandes
```
GET    /api/admin/orders           - Toutes les commandes
GET    /api/admin/orders/:id      - Détails commande
PUT    /api/admin/orders/:id/status - Modifier statut
GET    /api/admin/orders/stats    - Statistiques commandes
```

#### 5.4.2 Endpoints Admin - Menu
```
POST   /api/admin/menu             - Créer un produit
PUT    /api/admin/menu/:id         - Modifier un produit
DELETE /api/admin/menu/:id         - Supprimer un produit
POST   /api/admin/menu/categories  - Créer une catégorie
PUT    /api/admin/menu/categories/:id - Modifier catégorie
```

#### 5.4.3 Endpoints Admin - Réservations
```
GET    /api/admin/reservations     - Toutes les réservations
PUT    /api/admin/reservations/:id - Modifier réservation
DELETE /api/admin/reservations/:id - Annuler réservation
```

#### 5.4.4 Endpoints Admin - Statistiques
```
GET    /api/admin/stats/dashboard  - Dashboard stats
GET    /api/admin/stats/sales      - Statistiques ventes
GET    /api/admin/stats/products   - Produits populaires
GET    /api/admin/stats/customers  - Statistiques clients
```

---

## 6. Base de Données PostgreSQL

### 6.1 Schéma de Base de Données

#### 6.1.1 Table Users
```sql
- id (UUID, PK)
- email (VARCHAR, UNIQUE)
- password_hash (VARCHAR)
- first_name (VARCHAR)
- last_name (VARCHAR)
- phone (VARCHAR)
- role (ENUM: 'customer', 'admin', 'staff')
- email_verified (BOOLEAN)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### 6.1.2 Table Products
```sql
- id (UUID, PK)
- name (VARCHAR)
- description (TEXT)
- price (DECIMAL)
- category_id (UUID, FK -> Categories)
- image_url (VARCHAR)
- available (BOOLEAN)
- allergens (JSONB)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### 6.1.3 Table Categories
```sql
- id (UUID, PK)
- name (VARCHAR)
- description (TEXT)
- display_order (INTEGER)
- created_at (TIMESTAMP)
```

#### 6.1.4 Table Orders
```sql
- id (UUID, PK)
- user_id (UUID, FK -> Users)
- order_number (VARCHAR, UNIQUE)
- type (ENUM: 'delivery', 'takeaway', 'dine_in')
- status (ENUM: 'pending', 'confirmed', 'preparing', 'ready', 'delivering', 'delivered', 'cancelled')
- total_amount (DECIMAL)
- delivery_address (JSONB)
- delivery_fee (DECIMAL)
- payment_method (VARCHAR)
- payment_status (ENUM: 'pending', 'paid', 'failed')
- notes (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### 6.1.5 Table OrderItems
```sql
- id (UUID, PK)
- order_id (UUID, FK -> Orders)
- product_id (UUID, FK -> Products)
- quantity (INTEGER)
- unit_price (DECIMAL)
- subtotal (DECIMAL)
- special_instructions (TEXT)
- created_at (TIMESTAMP)
```

#### 6.1.6 Table Reservations
```sql
- id (UUID, PK)
- user_id (UUID, FK -> Users, nullable)
- first_name (VARCHAR)
- last_name (VARCHAR)
- email (VARCHAR)
- phone (VARCHAR)
- reservation_date (DATE)
- reservation_time (TIME)
- number_of_guests (INTEGER)
- status (ENUM: 'pending', 'confirmed', 'cancelled', 'completed')
- special_requests (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### 6.1.7 Table Cart
```sql
- id (UUID, PK)
- user_id (UUID, FK -> Users)
- product_id (UUID, FK -> Products)
- quantity (INTEGER)
- special_instructions (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### 6.1.8 Table DeliveryZones
```sql
- id (UUID, PK)
- name (VARCHAR)
- description (TEXT)
- delivery_fee (DECIMAL)
- estimated_time (INTEGER) -- en minutes
- polygon_coordinates (JSONB) -- pour la zone géographique
- active (BOOLEAN)
- created_at (TIMESTAMP)
```

#### 6.1.9 Table Payments
```sql
- id (UUID, PK)
- order_id (UUID, FK -> Orders)
- amount (DECIMAL)
- payment_method (VARCHAR)
- payment_provider (VARCHAR)
- transaction_id (VARCHAR)
- status (ENUM: 'pending', 'completed', 'failed', 'refunded')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### 6.1.10 Table Promotions
```sql
- id (UUID, PK)
- name (VARCHAR)
- description (TEXT)
- discount_type (ENUM: 'percentage', 'fixed')
- discount_value (DECIMAL)
- start_date (DATE)
- end_date (DATE)
- min_order_amount (DECIMAL, nullable)
- applicable_products (JSONB, nullable) -- null = tous les produits
- active (BOOLEAN)
- created_at (TIMESTAMP)
```

---

## 7. Sécurité

### 7.1 Authentification et Autorisation
- **JWT Tokens** : Access token + Refresh token
- **Hachage des mots de passe** : bcrypt avec salt
- **Validation des données** : class-validator (NestJS)
- **Rate limiting** : Protection contre les attaques brute force
- **CORS** : Configuration appropriée

### 7.2 Protection des Données
- **HTTPS** : Obligatoire en production
- **Sanitization** : Nettoyage des inputs utilisateur
- **SQL Injection** : Utilisation d'ORM (TypeORM/Prisma)
- **XSS Protection** : Validation et échappement des données

### 7.3 Conformité
- **RGPD** : Gestion des données personnelles
- **CGU/CGV** : Conditions générales d'utilisation et de vente
- **Politique de confidentialité** : Transparence sur l'utilisation des données

---

## 8. Intégrations Externes

### 8.1 Paiement
- **Stripe** : Paiements par carte bancaire internationale
- **Mobile Money** : Orange Money, MTN Mobile Money (API locales)
- **Alternative** : Solution de paiement locale ivoirienne

### 8.2 Communication
- **Email** : SendGrid, Mailgun, ou service local
- **SMS** : Service SMS pour confirmations (Twilio ou service local)
- **Notifications Push** : ServiceWorker pour notifications navigateur

### 8.3 Cartographie
- **Google Maps API** : Carte interactive, géolocalisation
- **Alternative** : OpenStreetMap avec Leaflet

### 8.4 Analytics
- **Google Analytics** : Suivi du trafic
- **Hotjar/Microsoft Clarity** : Analyse du comportement utilisateur

---

## 9. Design et UX

### 9.1 Identité Visuelle
- **Couleurs** : Palette cohérente avec l'identité du restaurant
- **Typographie** : Polices lisibles et élégantes
- **Images** : Photos haute qualité des plats et du restaurant
- **Logo** : Intégration du logo du restaurant

### 9.2 Expérience Utilisateur
- **Navigation intuitive** : Menu clair et accessible
- **Feedback visuel** : Loading states, messages de confirmation
- **Erreurs** : Messages d'erreur clairs et utiles
- **Accessibilité** : Contraste, navigation clavier, ARIA labels

### 9.3 Responsive Design
- **Mobile** : Expérience optimisée pour smartphones
- **Tablette** : Adaptation pour écrans moyens
- **Desktop** : Mise en page complète pour grands écrans

---

## 10. Performance et Scalabilité

### 10.1 Optimisations Frontend
- **Code splitting** : Chargement à la demande
- **Lazy loading** : Images et composants
- **Caching** : Service Worker pour mise en cache
- **Bundle size** : Optimisation de la taille des bundles

### 10.2 Optimisations Backend
- **Caching** : Redis pour cache des requêtes fréquentes
- **Pagination** : Pour les listes longues
- **Indexation DB** : Index sur colonnes fréquemment requêtées
- **Compression** : Gzip/Brotli pour les réponses API

### 10.3 Scalabilité
- **Load balancing** : Répartition de charge
- **CDN** : Distribution des assets statiques
- **Database** : Optimisation des requêtes, connection pooling

---

## 11. Tests

### 11.1 Tests Frontend
- **Unit tests** : Jest + React Testing Library
- **Integration tests** : Tests de composants
- **E2E tests** : Cypress ou Playwright

### 11.2 Tests Backend
- **Unit tests** : Jest pour les services
- **Integration tests** : Tests des endpoints API
- **E2E tests** : Tests complets des flux

### 11.3 Tests de Performance
- **Load testing** : K6 ou Artillery
- **Lighthouse** : Audit de performance frontend

---

## 12. Déploiement et DevOps

### 12.1 Environnements
- **Development** : Environnement local
- **Staging** : Environnement de test
- **Production** : Environnement de production

### 12.2 CI/CD
- **GitHub Actions / GitLab CI** : Automatisation des déploiements
- **Tests automatiques** : Exécution avant déploiement
- **Déploiement automatique** : Après validation des tests

### 12.3 Monitoring
- **Logs** : Centralisation des logs (Winston, Pino)
- **Error tracking** : Sentry pour le suivi des erreurs
- **Uptime monitoring** : Surveillance de la disponibilité
- **Performance monitoring** : APM pour le backend

---

## 13. Documentation

### 13.1 Documentation Technique
- **API Documentation** : Swagger/OpenAPI
- **Code comments** : Commentaires dans le code
- **README** : Instructions d'installation et de développement

### 13.2 Documentation Utilisateur
- **Guide utilisateur** : Pour les clients
- **Guide administrateur** : Pour la gestion du back-office

---

## 14. Planning et Phases de Développement

### 14.1 Phase 1 : Site Vitrine (4-6 semaines)
- **Semaine 1-2** : Setup projet, design, pages statiques
- **Semaine 3-4** : Intégration contenu, formulaire contact/réservation
- **Semaine 5-6** : Tests, optimisations, déploiement

### 14.2 Phase 2 : Web App (6-8 semaines)
- **Semaine 1-2** : Authentification, gestion utilisateurs
- **Semaine 3-4** : API backend, base de données
- **Semaine 5-6** : Panier, favoris, gestion compte
- **Semaine 7-8** : Tests, corrections, déploiement

### 14.3 Phase 3 : Fonctionnalités Avancées (8-10 semaines)
- **Semaine 1-3** : Système de commande, paiement
- **Semaine 4-5** : Gestion livraison, zones
- **Semaine 6-7** : Panel administrateur
- **Semaine 8-9** : Statistiques, rapports
- **Semaine 10** : Tests finaux, optimisations, déploiement

---

## 15. Budget et Ressources

### 15.1 Équipe Requise
- **1-2 Développeurs Frontend** : React/TypeScript
- **1-2 Développeurs Backend** : NestJS
- **1 Designer UX/UI** : Design et expérience utilisateur
- **1 DevOps** : Déploiement et infrastructure (peut être partagé)

### 15.2 Coûts Récurrents
- **Hébergement** : Serveur/VPS/Cloud
- **Base de données** : PostgreSQL (hébergée ou self-hosted)
- **Domaines** : Nom de domaine (.ci, .com)
- **SSL** : Certificat HTTPS
- **APIs externes** : Paiement, email, SMS, cartes
- **CDN** : Distribution de contenu

---

## 16. Maintenance et Support

### 16.1 Maintenance
- **Mises à jour** : Sécurité, dépendances
- **Backups** : Sauvegardes régulières de la base de données
- **Monitoring** : Surveillance continue

### 16.2 Support
- **Documentation** : Guides pour l'équipe du restaurant
- **Formation** : Formation à l'utilisation du panel admin
- **Support technique** : Support en cas de problème

---

## 17. Évolutions Futures (Post-MVP)

### 17.1 Fonctionnalités Additionnelles
- **Application mobile** : iOS et Android (React Native)
- **Programme de fidélité** : Points, récompenses
- **Avis clients** : Système de notation et commentaires
- **Chat en direct** : Support client en temps réel
- **Réservation de table en temps réel** : Intégration système de réservation
- **Gestion des stocks** : Suivi des ingrédients
- **Multi-restaurants** : Si expansion à plusieurs établissements

### 17.2 Intégrations Avancées
- **Réseaux sociaux** : Partage automatique, intégration Instagram
- **Marketing automation** : Campagnes email, SMS marketing
- **CRM** : Gestion de la relation client avancée

---

## 18. Critères d'Acceptation

### 18.1 Site Vitrine
- ✅ Toutes les pages sont accessibles et fonctionnelles
- ✅ Design responsive sur tous les appareils
- ✅ Formulaire de contact fonctionne
- ✅ Formulaire de réservation fonctionne
- ✅ Temps de chargement < 3 secondes
- ✅ SEO optimisé

### 18.2 Web App
- ✅ Authentification complète (inscription, connexion, mot de passe oublié)
- ✅ Gestion de profil utilisateur
- ✅ Panier fonctionnel
- ✅ API REST complète et documentée
- ✅ Sécurité des données utilisateur

### 18.3 Fonctionnalités Avancées
- ✅ Commande en ligne complète (livraison, à emporter)
- ✅ Paiement fonctionnel (au moins une méthode)
- ✅ Suivi de commande en temps réel
- ✅ Panel administrateur complet
- ✅ Gestion des réservations
- ✅ Statistiques et rapports

---

## 19. Glossaire

- **MVP** : Minimum Viable Product (Produit Minimum Viable)
- **API** : Application Programming Interface
- **JWT** : JSON Web Token
- **CRUD** : Create, Read, Update, Delete
- **SEO** : Search Engine Optimization
- **UX** : User Experience
- **UI** : User Interface
- **CDN** : Content Delivery Network
- **CI/CD** : Continuous Integration / Continuous Deployment

---

## 20. Spécifications Détaillées - Flux Utilisateur

### 20.1 Flux de Réservation de Table

#### Étape 1 : Accès au Formulaire
- L'utilisateur clique sur "Réserver une table" depuis n'importe quelle page
- Redirection vers `/reservation`
- Affichage du formulaire avec calendrier

#### Étape 2 : Sélection Date/Heure
- Calendrier interactif avec dates disponibles en surbrillance
- Sélection de la date (minimum : jour même, maximum : 30 jours à l'avance)
- Sélection de l'heure (créneaux de 30 minutes entre 12h-14h et 19h-22h)
- Affichage en temps réel des créneaux disponibles/occupés

#### Étape 3 : Informations Personnelles
- Si utilisateur connecté : pré-remplissage automatique
- Si utilisateur non connecté : formulaire complet
- Validation en temps réel des champs

#### Étape 4 : Confirmation
- Récapitulatif de la réservation
- Envoi email de confirmation avec QR code (optionnel)
- SMS de confirmation (optionnel)
- Numéro de réservation généré

#### Étape 5 : Suivi
- Email de rappel 24h avant
- Email de rappel 2h avant
- Possibilité d'annuler/modifier depuis le compte utilisateur

### 20.2 Flux de Commande en Ligne

#### Étape 1 : Navigation Menu
- Parcours des catégories (Entrées, Plats, Desserts, Boissons)
- Filtres : Végétarien, Sans gluten, Prix, Popularité
- Recherche par nom de plat
- Affichage des détails au clic (image, description, allergènes, prix)

#### Étape 2 : Ajout au Panier
- Sélection de la quantité
- Options personnalisables (ex: cuisson, accompagnements)
- Notes spéciales (allergies, préférences)
- Ajout au panier avec animation de confirmation
- Badge compteur sur l'icône panier

#### Étape 3 : Vérification Panier
- Affichage du panier (slide-in ou page dédiée)
- Modification des quantités
- Suppression d'articles
- Calcul automatique du total (sous-total + frais livraison + taxes)
- Code promo applicable

#### Étape 4 : Sélection Type de Commande
- **Livraison** :
  - Saisie de l'adresse complète
  - Vérification de la zone de livraison
  - Calcul automatique des frais et délai
  - Sélection d'un créneau de livraison
- **À emporter** :
  - Sélection d'un créneau de récupération
  - Pas de frais de livraison
- **Sur place** :
  - Numéro de table (si QR code scanné)
  - Service à table

#### Étape 5 : Paiement
- Récapitulatif final de la commande
- Sélection du mode de paiement :
  - Carte bancaire (formulaire sécurisé)
  - Mobile Money (Orange Money / MTN)
  - Espèces (à la livraison/récupération)
- Validation du paiement
- Confirmation avec numéro de commande

#### Étape 6 : Suivi Commande
- Page de confirmation avec numéro de commande
- Email de confirmation avec détails
- SMS de confirmation
- Suivi en temps réel du statut :
  - ✅ Confirmée
  - 👨‍🍳 En préparation
  - 📦 Prête
  - 🚗 En livraison
  - ✅ Livrée
- Notifications push (si autorisées)

### 20.3 Flux d'Authentification

#### Inscription
1. Clic sur "S'inscrire" ou "Créer un compte"
2. Formulaire : Nom, Prénom, Email, Téléphone, Mot de passe
3. Validation email (envoi lien de confirmation)
4. Acceptation des CGU/CGV
5. Création du compte
6. Connexion automatique après validation email

#### Connexion
1. Clic sur "Se connecter"
2. Saisie email/mot de passe
3. Option "Se souvenir de moi"
4. Validation et génération du token JWT
5. Redirection vers la page d'origine ou dashboard

#### Mot de Passe Oublié
1. Clic sur "Mot de passe oublié"
2. Saisie de l'email
3. Envoi email avec lien de réinitialisation
4. Clic sur le lien (valide 1h)
5. Saisie nouveau mot de passe
6. Confirmation et connexion automatique

---

## 21. Spécifications UI/UX Détaillées

### 21.1 Design System

#### Palette de Couleurs
```
Primaire (Bleu/Rouge français) :
- Primary: #1E3A8A (Bleu marine)
- Primary Light: #3B82F6
- Primary Dark: #1E40AF

Secondaire (Or/Beige) :
- Secondary: #D4AF37 (Or)
- Secondary Light: #F4D03F
- Secondary Dark: #B8860B

Neutres :
- Background: #FFFFFF
- Surface: #F8F9FA
- Text Primary: #1A1A1A
- Text Secondary: #6B7280
- Border: #E5E7EB
- Error: #DC2626
- Success: #10B981
- Warning: #F59E0B
```

#### Typographie
```
Titres :
- H1: 48px, Bold, "Playfair Display" ou "Cormorant Garamond"
- H2: 36px, Bold
- H3: 24px, SemiBold
- H4: 20px, SemiBold

Corps :
- Body Large: 18px, Regular
- Body: 16px, Regular
- Body Small: 14px, Regular
- Caption: 12px, Regular

Police principale : "Inter" ou "Roboto"
Police décorative : "Playfair Display" (titres)
```

#### Composants UI Standards

**Boutons**
- Primary : Fond bleu, texte blanc, padding 12px 24px, border-radius 8px
- Secondary : Fond transparent, bordure bleue, texte bleu
- Danger : Fond rouge, texte blanc
- Disabled : Opacité 50%, curseur not-allowed

**Inputs**
- Hauteur : 48px
- Border-radius : 8px
- Border : 1px solid #E5E7EB
- Focus : Border bleu, shadow
- Error : Border rouge, message d'erreur en dessous

**Cards**
- Shadow : 0 2px 8px rgba(0,0,0,0.1)
- Border-radius : 12px
- Padding : 16px
- Hover : Shadow augmentée, légère élévation

### 21.2 Responsive Breakpoints

```css
/* Mobile First Approach */
Mobile: 320px - 767px
  - Navigation : Menu hamburger
  - Colonnes : 1 colonne
  - Images : Pleine largeur
  - Typographie : Réduite de 20%

Tablet: 768px - 1023px
  - Navigation : Menu horizontal compact
  - Colonnes : 2 colonnes (grid)
  - Images : 50% largeur
  - Typographie : Taille normale

Desktop: 1024px - 1439px
  - Navigation : Menu horizontal complet
  - Colonnes : 3-4 colonnes
  - Images : Optimisées selon contexte
  - Typographie : Taille normale

Large Desktop: 1440px+
  - Navigation : Menu horizontal avec espacements
  - Colonnes : 4+ colonnes
  - Container max-width : 1440px
  - Typographie : Légèrement augmentée
```

### 21.3 Animations et Transitions

- **Transitions globales** : 0.3s ease-in-out
- **Hover effects** : Scale 1.05, shadow augmentée
- **Loading states** : Skeleton screens ou spinners
- **Page transitions** : Fade in/out (0.2s)
- **Notifications** : Slide in depuis le haut (0.3s)
- **Modals** : Fade + scale (0.3s)

### 21.4 Accessibilité

- **Contraste** : Minimum 4.5:1 pour texte normal, 3:1 pour texte large
- **Navigation clavier** : Tab order logique, focus visible
- **ARIA labels** : Tous les éléments interactifs
- **Alt text** : Toutes les images descriptives
- **Skip links** : Lien pour sauter la navigation
- **Screen readers** : Compatible avec NVDA, JAWS, VoiceOver

---

## 22. Adaptation au Contexte Ivoirien

### 22.1 Devise et Formatage

#### Devise
- **Monnaie principale** : Franc CFA (FCFA / XOF)
- **Affichage** : "5 000 FCFA" ou "5 000 XOF"
- **Formatage** : Espaces comme séparateurs de milliers
- **Conversion** : Optionnellement afficher équivalent en EUR (taux fixe ou API)

#### Format de Dates
- **Format principal** : JJ/MM/AAAA (format français)
- **Exemple** : "15/03/2024"
- **Heures** : Format 24h (14h30) ou 12h (2:30 PM) selon préférence utilisateur
- **Fuseau horaire** : GMT+0 (Abidjan)

#### Numéros de Téléphone
- **Format** : +225 XX XX XX XX XX
- **Validation** : Format ivoirien (10 chiffres après +225)
- **Affichage** : Avec espaces pour lisibilité
- **Exemple** : +225 07 12 34 56 78

### 22.2 Langues et Localisation

#### Langues Supportées
1. **Français** (par défaut) : Langue principale
2. **Anglais** : Pour la clientèle internationale
3. **Optionnel** : Dioula, Baoulé (langues locales)

#### Contenu Localisé
- **Menu** : Descriptions en français, traductions disponibles
- **Interface** : Tous les textes traduits
- **Notifications** : Email/SMS dans la langue préférée de l'utilisateur
- **Documents** : CGU/CGV en français et anglais

### 22.3 Méthodes de Paiement Locales

#### Mobile Money (Prioritaire)
- **Orange Money** :
  - API officielle Orange Money Côte d'Ivoire
  - Intégration via webhook pour confirmation
  - Numéro de téléphone comme identifiant
- **MTN Mobile Money** :
  - API MTN MoMo
  - Processus similaire à Orange Money
- **Moov Money** : Si disponible

#### Cartes Bancaires
- **Cartes locales** : Visa, Mastercard (émises localement)
- **Cartes internationales** : Acceptées via Stripe
- **3D Secure** : Obligatoire pour sécurité

#### Autres Méthodes
- **Espèces** : Option "Payer à la livraison"
- **Virement bancaire** : Pour commandes importantes

### 22.4 Zones de Livraison - Abidjan

#### Zones Principales
1. **Cocody** : Frais 2 000 FCFA, Délai 30-45 min
2. **Marcory** : Frais 2 000 FCFA, Délai 30-45 min
3. **Yopougon** : Frais 2 500 FCFA, Délai 45-60 min
4. **Adjamé** : Frais 2 000 FCFA, Délai 30-45 min
5. **Plateau** : Frais 1 500 FCFA, Délai 20-30 min
6. **Koumassi** : Frais 2 500 FCFA, Délai 45-60 min
7. **Treichville** : Frais 2 000 FCFA, Délai 30-45 min

#### Zones Secondaires
- Zones plus éloignées : Frais 3 000-5 000 FCFA, Délai 60-90 min
- Validation automatique de la zone selon l'adresse saisie

### 22.5 Horaires et Jours Fériés

#### Horaires d'Ouverture
- **Déjeuner** : 12h00 - 15h00 (tous les jours sauf lundi)
- **Dîner** : 19h00 - 23h00 (tous les jours sauf lundi)
- **Fermeture** : Lundi (jour de repos)

#### Jours Fériés en Côte d'Ivoire
- Nouvel An (1er janvier)
- Fête du Travail (1er mai)
- Fête Nationale (7 août)
- Toussaint (1er novembre)
- Noël (25 décembre)
- Fêtes religieuses (variables selon calendrier)

**Gestion** : Calendrier avec jours fériés pré-configurés, possibilité de modifier les horaires pour ces jours.

---

## 23. Spécifications Techniques Avancées

### 23.1 Architecture API REST - Exemples Détaillés

#### Endpoint : Créer une Commande
```typescript
POST /api/orders
Headers: {
  Authorization: "Bearer <JWT_TOKEN>",
  Content-Type: "application/json"
}

Body: {
  type: "delivery" | "takeaway" | "dine_in",
  items: [
    {
      product_id: "uuid",
      quantity: 2,
      special_instructions: "Sans oignons",
      unit_price: 5000
    }
  ],
  delivery_address: {
    street: "Rue de la République",
    city: "Abidjan",
    district: "Cocody",
    postal_code: "08 BP 1234",
    coordinates: {
      lat: 5.3600,
      lng: -4.0083
    }
  },
  payment_method: "mobile_money" | "card" | "cash",
  promo_code: "PROMO10" (optionnel)
}

Response 201: {
  id: "uuid",
  order_number: "CMD-2024-001234",
  status: "pending",
  total_amount: 15000,
  delivery_fee: 2000,
  estimated_delivery_time: "2024-03-15T14:30:00Z",
  payment_intent_id: "pi_xxx" (si paiement en ligne)
}
```

#### Endpoint : Suivi de Commande
```typescript
GET /api/orders/:id/tracking
Headers: {
  Authorization: "Bearer <JWT_TOKEN>"
}

Response 200: {
  order_number: "CMD-2024-001234",
  status: "preparing",
  status_history: [
    {
      status: "pending",
      timestamp: "2024-03-15T12:00:00Z",
      message: "Commande reçue"
    },
    {
      status: "confirmed",
      timestamp: "2024-03-15T12:05:00Z",
      message: "Commande confirmée"
    },
    {
      status: "preparing",
      timestamp: "2024-03-15T12:10:00Z",
      message: "En cours de préparation"
    }
  ],
  estimated_ready_time: "2024-03-15T13:00:00Z",
  delivery_tracking: {
    driver_name: "Kouassi Jean",
    driver_phone: "+225 07 12 34 56 78",
    current_location: {
      lat: 5.3600,
      lng: -4.0083
    },
    estimated_arrival: "2024-03-15T13:30:00Z"
  } (si type = delivery)
}
```

### 23.2 WebSockets - Notifications Temps Réel

#### Connexion WebSocket
```typescript
// Client se connecte
ws://api.restaurant.ci/ws?token=<JWT_TOKEN>

// Messages reçus
{
  type: "order_status_update",
  data: {
    order_id: "uuid",
    status: "ready",
    message: "Votre commande est prête"
  }
}

{
  type: "reservation_reminder",
  data: {
    reservation_id: "uuid",
    message: "Rappel : Votre réservation est dans 2 heures"
  }
}
```

### 23.3 Gestion des Erreurs

#### Codes d'Erreur Standardisés
```typescript
// Format de réponse d'erreur
{
  statusCode: 400 | 401 | 403 | 404 | 409 | 422 | 500,
  message: "Message d'erreur lisible",
  error: "ERROR_CODE",
  details: {
    field: "email",
    reason: "Email déjà utilisé"
  },
  timestamp: "2024-03-15T12:00:00Z"
}

// Codes d'erreur personnalisés
- AUTH_001: "Email ou mot de passe incorrect"
- AUTH_002: "Token expiré"
- ORDER_001: "Produit non disponible"
- ORDER_002: "Zone de livraison non couverte"
- PAYMENT_001: "Paiement échoué"
- PAYMENT_002: "Solde insuffisant (Mobile Money)"
```

### 23.4 Rate Limiting

```typescript
// Limites par endpoint
- /api/auth/login: 5 tentatives / 15 minutes
- /api/auth/register: 3 tentatives / heure
- /api/orders: 10 requêtes / minute
- /api/reservations: 5 requêtes / minute
- /api/admin/*: 100 requêtes / minute (admin uniquement)

// Réponse en cas de limite dépassée
{
  statusCode: 429,
  message: "Trop de requêtes. Veuillez réessayer plus tard.",
  retryAfter: 60 // secondes
}
```

---

## 24. Notifications et Communications

### 24.1 Notifications Email

#### Templates Email Requis

**1. Confirmation d'Inscription**
- Sujet : "Bienvenue chez [Nom Restaurant]"
- Contenu : Message de bienvenue, lien de confirmation email
- Design : Template HTML avec logo, couleurs du restaurant

**2. Confirmation de Réservation**
- Sujet : "Réservation confirmée - [Date] [Heure]"
- Contenu : Détails réservation, QR code (optionnel), instructions
- Rappel : 24h avant et 2h avant

**3. Confirmation de Commande**
- Sujet : "Commande #[Numéro] confirmée"
- Contenu : Récapitulatif commande, montant, délai estimé, suivi

**4. Mise à Jour Statut Commande**
- Sujet : "Votre commande #[Numéro] - [Statut]"
- Contenu : Nouveau statut, message personnalisé, prochaines étapes

**5. Commande Livrée**
- Sujet : "Votre commande a été livrée"
- Contenu : Remerciement, lien pour laisser un avis, code promo fidélité

**6. Mot de Passe Oublié**
- Sujet : "Réinitialisation de votre mot de passe"
- Contenu : Lien de réinitialisation (valide 1h), instructions

### 24.2 Notifications SMS

#### SMS Requis
- Confirmation de réservation (optionnel)
- Rappel réservation (2h avant)
- Confirmation de commande
- Commande prête (pour à emporter)
- Livreur en route (pour livraison)
- Commande livrée

#### Format SMS
```
[Nom Restaurant] Votre réservation est confirmée pour le 15/03 à 19h30. 
Numéro: RES-2024-001234. 
Annuler: https://restaurant.ci/reservations/cancel/xxx
```

### 24.3 Notifications Push (Navigateur)

#### Événements Notifiables
- Nouvelle commande (admin)
- Statut commande changé (client)
- Nouvelle réservation (admin)
- Rappel réservation (client)
- Promotion spéciale (tous)

#### Permissions
- Demande d'autorisation à la première visite
- Option dans les paramètres du compte pour activer/désactiver

---

## 25. Sécurité Avancée

### 25.1 Protection des Données Personnelles

#### Données Collectées
- **Obligatoires** : Nom, prénom, email, téléphone (pour commandes)
- **Optionnelles** : Adresse de livraison, préférences alimentaires
- **Automatiques** : Historique commandes, adresse IP, cookies

#### Conformité RGPD
- **Consentement explicite** : Checkbox obligatoire pour CGU/CGV
- **Droit à l'oubli** : Suppression complète des données sur demande
- **Portabilité** : Export des données utilisateur (format JSON)
- **Accès** : Consultation des données personnelles depuis le compte
- **Cookies** : Bannière de consentement, gestion des préférences

### 25.2 Sécurité des Paiements

#### PCI DSS Compliance
- **Aucune donnée de carte stockée** : Utilisation de tokens Stripe
- **Chiffrement** : HTTPS obligatoire, TLS 1.3
- **Validation** : 3D Secure pour cartes européennes
- **Logs** : Aucun log de numéros de carte complets

#### Mobile Money
- **Validation** : Vérification du numéro de téléphone
- **Webhooks** : Confirmation depuis le provider
- **Timeout** : 5 minutes pour compléter le paiement
- **Annulation** : Commande annulée si paiement non confirmé

### 25.3 Protection contre les Abus

#### Vérifications Automatiques
- **Email unique** : Un compte par email
- **Téléphone unique** : Un compte par numéro (optionnel)
- **Limite commandes** : Maximum 10 commandes/jour par compte
- **Détection fraude** : Alertes pour commandes suspectes (montant élevé, adresse inhabituelle)

---

## 26. Tests et Qualité

### 26.1 Tests Frontend

#### Tests Unitaires (Jest + React Testing Library)
```typescript
// Exemple : Test du composant ProductCard
describe('ProductCard', () => {
  it('affiche correctement les informations du produit', () => {
    const product = {
      id: '1',
      name: 'Coq au Vin',
      price: 8500,
      image: '/images/coq-au-vin.jpg'
    };
    
    render(<ProductCard product={product} />);
    
    expect(screen.getByText('Coq au Vin')).toBeInTheDocument();
    expect(screen.getByText('8 500 FCFA')).toBeInTheDocument();
  });
  
  it('appelle onAddToCart au clic sur le bouton', () => {
    const onAddToCart = jest.fn();
    // ... test
  });
});
```

#### Tests E2E (Cypress)
```typescript
// Exemple : Test du flux de commande complet
describe('Commande en ligne', () => {
  it('permet de créer une commande de A à Z', () => {
    cy.visit('/menu');
    cy.get('[data-testid="product-card"]').first().click();
    cy.get('[data-testid="add-to-cart"]').click();
    cy.get('[data-testid="cart-icon"]').click();
    cy.get('[data-testid="checkout-button"]').click();
    // ... suite du test
  });
});
```

### 26.2 Tests Backend

#### Tests Unitaires (Jest)
```typescript
// Exemple : Test du service Orders
describe('OrdersService', () => {
  it('calcule correctement le total d\'une commande', () => {
    const items = [
      { quantity: 2, unit_price: 5000 },
      { quantity: 1, unit_price: 3000 }
    ];
    const deliveryFee = 2000;
    
    const total = ordersService.calculateTotal(items, deliveryFee);
    
    expect(total).toBe(15000);
  });
});
```

#### Tests d'Intégration
```typescript
// Exemple : Test de l'endpoint POST /api/orders
describe('POST /api/orders', () => {
  it('crée une commande avec succès', async () => {
    const response = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        type: 'delivery',
        items: [...]
      });
    
    expect(response.status).toBe(201);
    expect(response.body.order_number).toBeDefined();
  });
});
```

### 26.3 Tests de Performance

#### Frontend (Lighthouse)
- **Performance** : Score > 90
- **Accessibility** : Score > 95
- **Best Practices** : Score > 90
- **SEO** : Score > 90

#### Backend (Load Testing)
- **K6** : Tests de charge
  - 100 utilisateurs simultanés
  - Temps de réponse < 200ms (p95)
  - Taux d'erreur < 1%

---

## 27. Documentation API (Swagger)

### 27.1 Configuration Swagger

```typescript
// backend/src/main.ts
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

const config = new DocumentBuilder()
  .setTitle('Restaurant API')
  .setDescription('API pour le système de gestion du restaurant')
  .setVersion('1.0')
  .addBearerAuth()
  .addTag('auth', 'Authentification')
  .addTag('orders', 'Commandes')
  .addTag('reservations', 'Réservations')
  .addTag('admin', 'Administration')
  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api/docs', app, document);
```

### 27.2 Exemples de Documentation

Chaque endpoint doit être documenté avec :
- Description
- Paramètres (query, body, path)
- Réponses possibles (200, 400, 401, 404, 500)
- Exemples de requêtes/réponses
- Schémas de données (DTOs)

---

## 28. Déploiement et Infrastructure

### 28.1 Environnements

#### Development
- **Frontend** : Vite dev server (localhost:5173)
- **Backend** : NestJS dev (localhost:3000)
- **Database** : PostgreSQL local ou Docker
- **Hot reload** : Activé

#### Staging
- **URL** : https://staging.restaurant.ci
- **Base de données** : PostgreSQL dédiée (copie de prod)
- **SSL** : Certificat Let's Encrypt
- **Monitoring** : Activé

#### Production
- **URL** : https://www.restaurant.ci
- **Base de données** : PostgreSQL haute disponibilité
- **CDN** : CloudFlare ou AWS CloudFront
- **Backup** : Automatique quotidien
- **Monitoring** : Sentry, LogRocket, UptimeRobot

### 28.2 Options d'Hébergement

#### Option 1 : Vercel (Frontend) + Railway/Render (Backend)
- **Avantages** : Simple, gratuit pour débuter
- **Inconvénients** : Limites sur le plan gratuit

#### Option 2 : AWS
- **Frontend** : S3 + CloudFront
- **Backend** : EC2 ou ECS
- **Database** : RDS PostgreSQL
- **Avantages** : Scalable, professionnel
- **Inconvénients** : Plus complexe, coûts variables

#### Option 3 : DigitalOcean
- **Droplet** : 4GB RAM minimum
- **Database** : Managed PostgreSQL
- **Avantages** : Prix fixe, simple
- **Inconvénients** : Moins scalable qu'AWS

### 28.3 CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run tests
        run: npm test
  
  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Vercel
        # ...
  
  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Railway
        # ...
```

---

## 29. Maintenance et Évolutions

### 29.1 Maintenance Préventive

#### Hebdomadaire
- Vérification des logs d'erreurs
- Vérification de l'espace disque
- Test des backups

#### Mensuelle
- Mise à jour des dépendances (sécurité)
- Analyse des performances
- Revue des statistiques d'utilisation

#### Trimestrielle
- Audit de sécurité
- Optimisation de la base de données
- Revue des fonctionnalités peu utilisées

### 29.2 Roadmap Post-MVP

#### Q1 Post-Lancement
- Application mobile (React Native)
- Programme de fidélité
- Système d'avis clients

#### Q2 Post-Lancement
- Chat en direct
- Intégration réseaux sociaux
- Marketing automation

#### Q3 Post-Lancement
- Multi-restaurants (si expansion)
- Gestion des stocks avancée
- Analytics avancés

---

## 30. Contacts et Validation

### 30.1 Points de Contact
- **Chef de projet** : [À définir]
- **Développeur principal** : [À définir]
- **Client** : [À définir]

### 30.2 Validation
Ce cahier des charges doit être validé par toutes les parties prenantes avant le début du développement.

---

**Date de création** : [Date]
**Version** : 2.0
**Dernière mise à jour** : [Date]

### 20.1 Points de Contact
- **Chef de projet** : [À définir]
- **Développeur principal** : [À définir]
- **Client** : [À définir]

### 20.2 Validation
Ce cahier des charges doit être validé par toutes les parties prenantes avant le début du développement.

---

**Date de création** : [Date]
**Version** : 1.0
**Dernière mise à jour** : [Date]

