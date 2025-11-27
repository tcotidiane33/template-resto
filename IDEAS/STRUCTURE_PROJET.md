# Structure du Projet - Restaurant Web Application

## Architecture du Projet

```
Resto/
├── frontend/                 # Application React + TypeScript
│   ├── public/
│   ├── src/
│   │   ├── components/      # Composants réutilisables
│   │   ├── pages/          # Pages de l'application
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # Services API
│   │   ├── store/          # State management (Redux/Zustand)
│   │   ├── types/          # Types TypeScript
│   │   ├── utils/          # Utilitaires
│   │   ├── styles/         # Styles globaux
│   │   └── App.tsx
│   ├── package.json
│   └── tsconfig.json
│
├── backend/                 # API NestJS
│   ├── src/
│   │   ├── auth/           # Module d'authentification
│   │   ├── users/          # Module utilisateurs
│   │   ├── products/       # Module produits/menu
│   │   ├── orders/         # Module commandes
│   │   ├── reservations/   # Module réservations
│   │   ├── payments/       # Module paiements
│   │   ├── admin/          # Module administrateur
│   │   ├── common/         # Utilitaires communs
│   │   ├── config/         # Configuration
│   │   └── main.ts
│   ├── package.json
│   └── tsconfig.json
│
├── database/                # Scripts de base de données
│   ├── migrations/         # Migrations PostgreSQL
│   ├── seeds/             # Données de test
│   └── schema.sql         # Schéma de base de données
│
├── docs/                   # Documentation
│   ├── API.md             # Documentation API
│   └── DEPLOYMENT.md      # Guide de déploiement
│
└── README.md               # Documentation principale
```

## Structure Détaillée Frontend

```
frontend/src/
├── components/
│   ├── common/            # Composants communs
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Modal/
│   │   ├── Loading/
│   │   └── Card/
│   ├── layout/            # Composants de layout
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Sidebar/
│   │   └── Layout.tsx
│   ├── menu/              # Composants menu
│   │   ├── ProductCard/
│   │   ├── CategoryFilter/
│   │   └── MenuList/
│   ├── cart/              # Composants panier
│   │   ├── CartItem/
│   │   ├── CartSummary/
│   │   └── Cart.tsx
│   └── order/             # Composants commande
│       ├── OrderForm/
│       ├── OrderSummary/
│       └── OrderTracking/
│
├── pages/
│   ├── Home/
│   ├── Menu/
│   ├── About/
│   ├── Contact/
│   ├── Reservation/
│   ├── Auth/
│   │   ├── Login/
│   │   └── Register/
│   ├── Profile/
│   ├── Orders/
│   ├── Checkout/
│   └── Admin/
│       ├── Dashboard/
│       ├── Orders/
│       ├── Menu/
│       ├── Reservations/
│       └── Statistics/
│
├── hooks/
│   ├── useAuth.ts
│   ├── useCart.ts
│   ├── useOrders.ts
│   └── useReservations.ts
│
├── services/
│   ├── api.ts             # Configuration axios
│   ├── auth.service.ts
│   ├── products.service.ts
│   ├── orders.service.ts
│   ├── reservations.service.ts
│   └── payments.service.ts
│
├── store/
│   ├── slices/
│   │   ├── authSlice.ts
│   │   ├── cartSlice.ts
│   │   └── userSlice.ts
│   └── store.ts
│
├── types/
│   ├── user.types.ts
│   ├── product.types.ts
│   ├── order.types.ts
│   ├── reservation.types.ts
│   └── api.types.ts
│
├── utils/
│   ├── formatters.ts      # Formatage dates, prix
│   ├── validators.ts      # Validation formulaires
│   └── constants.ts       # Constantes
│
└── styles/
    ├── globals.css
    ├── variables.css
    └── mixins.css
```

## Structure Détaillée Backend

```
backend/src/
├── auth/
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── auth.module.ts
│   ├── strategies/
│   │   ├── jwt.strategy.ts
│   │   └── local.strategy.ts
│   └── guards/
│       ├── jwt-auth.guard.ts
│       └── roles.guard.ts
│
├── users/
│   ├── users.controller.ts
│   ├── users.service.ts
│   ├── users.module.ts
│   ├── entities/
│   │   └── user.entity.ts
│   └── dto/
│       ├── create-user.dto.ts
│       └── update-user.dto.ts
│
├── products/
│   ├── products.controller.ts
│   ├── products.service.ts
│   ├── products.module.ts
│   ├── entities/
│   │   ├── product.entity.ts
│   │   └── category.entity.ts
│   └── dto/
│       ├── create-product.dto.ts
│       └── update-product.dto.ts
│
├── orders/
│   ├── orders.controller.ts
│   ├── orders.service.ts
│   ├── orders.module.ts
│   ├── entities/
│   │   ├── order.entity.ts
│   │   └── order-item.entity.ts
│   └── dto/
│       ├── create-order.dto.ts
│       └── update-order-status.dto.ts
│
├── reservations/
│   ├── reservations.controller.ts
│   ├── reservations.service.ts
│   ├── reservations.module.ts
│   ├── entities/
│   │   └── reservation.entity.ts
│   └── dto/
│       ├── create-reservation.dto.ts
│       └── update-reservation.dto.ts
│
├── payments/
│   ├── payments.controller.ts
│   ├── payments.service.ts
│   ├── payments.module.ts
│   ├── entities/
│   │   └── payment.entity.ts
│   ├── providers/
│   │   ├── stripe.provider.ts
│   │   └── mobile-money.provider.ts
│   └── dto/
│       └── create-payment.dto.ts
│
├── admin/
│   ├── admin.controller.ts
│   ├── admin.service.ts
│   ├── admin.module.ts
│   └── dto/
│       └── stats.dto.ts
│
├── common/
│   ├── decorators/
│   │   ├── roles.decorator.ts
│   │   └── current-user.decorator.ts
│   ├── filters/
│   │   └── http-exception.filter.ts
│   ├── interceptors/
│   │   └── transform.interceptor.ts
│   └── pipes/
│       └── validation.pipe.ts
│
├── config/
│   ├── database.config.ts
│   ├── jwt.config.ts
│   └── app.config.ts
│
├── app.module.ts
└── main.ts
```

## Technologies et Dépendances

### Frontend (React + TypeScript)
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.0",
    "axios": "^1.3.0",
    "@reduxjs/toolkit": "^1.9.0",
    "react-redux": "^8.9.0",
    "react-hook-form": "^7.43.0",
    "zod": "^3.21.0",
    "@hookform/resolvers": "^2.9.0",
    "date-fns": "^2.29.0",
    "react-query": "^3.39.0"
  },
  "devDependencies": {
    "@types/react": "^18.0.0",
    "@types/react-dom": "^18.0.0",
    "typescript": "^4.9.0",
    "vite": "^4.1.0",
    "@vitejs/plugin-react": "^3.1.0",
    "eslint": "^8.35.0",
    "prettier": "^2.8.0"
  }
}
```

### Backend (NestJS)
```json
{
  "dependencies": {
    "@nestjs/common": "^10.0.0",
    "@nestjs/core": "^10.0.0",
    "@nestjs/platform-express": "^10.0.0",
    "@nestjs/typeorm": "^10.0.0",
    "@nestjs/jwt": "^10.0.0",
    "@nestjs/passport": "^10.0.0",
    "typeorm": "^0.3.12",
    "pg": "^8.10.0",
    "passport": "^0.6.0",
    "passport-jwt": "^4.0.1",
    "passport-local": "^1.0.0",
    "bcrypt": "^5.1.0",
    "class-validator": "^0.14.0",
    "class-transformer": "^0.5.1",
    "reflect-metadata": "^0.1.13",
    "rxjs": "^7.8.0"
  },
  "devDependencies": {
    "@types/node": "^18.15.0",
    "@types/passport-jwt": "^3.0.9",
    "@types/passport-local": "^1.0.35",
    "@types/bcrypt": "^5.0.0",
    "typescript": "^5.0.0",
    "ts-node": "^10.9.0",
    "ts-loader": "^9.4.0",
    "nodemon": "^2.0.20"
  }
}
```

## Configuration TypeScript

### Frontend (tsconfig.json)
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@/components/*": ["src/components/*"],
      "@/pages/*": ["src/pages/*"],
      "@/services/*": ["src/services/*"],
      "@/types/*": ["src/types/*"],
      "@/utils/*": ["src/utils/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### Backend (tsconfig.json)
```json
{
  "compilerOptions": {
    "module": "commonjs",
    "declaration": true,
    "removeComments": true,
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true,
    "allowSyntheticDefaultImports": true,
    "target": "ES2021",
    "sourceMap": true,
    "outDir": "./dist",
    "baseUrl": "./",
    "incremental": true,
    "skipLibCheck": true,
    "strictNullChecks": false,
    "noImplicitAny": false,
    "strictBindCallApply": false,
    "forceConsistentCasingInFileNames": false,
    "noFallthroughCasesInSwitch": false,
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

## Variables d'Environnement

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=Restaurant Français
VITE_STRIPE_PUBLIC_KEY=pk_test_...
VITE_GOOGLE_MAPS_API_KEY=...
```

### Backend (.env)
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=resto_user
DB_PASSWORD=resto_password
DB_DATABASE=resto_db

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=24h

# App
PORT=3000
NODE_ENV=development

# Payment
STRIPE_SECRET_KEY=sk_test_...
MOBILE_MONEY_API_KEY=...

# Email
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASSWORD=your-password

# SMS
SMS_API_KEY=...
SMS_API_URL=...
```

## Scripts de Développement

### Frontend (package.json)
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "format": "prettier --write \"src/**/*.{ts,tsx,css}\""
  }
}
```

### Backend (package.json)
```json
{
  "scripts": {
    "build": "nest build",
    "format": "prettier --write \"src/**/*.ts\" \"test/**/*.ts\"",
    "start": "nest start",
    "start:dev": "nest start --watch",
    "start:debug": "nest start --debug --watch",
    "start:prod": "node dist/main",
    "lint": "eslint \"{src,apps,libs,test}/**/*.ts\" --fix",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:cov": "jest --coverage",
    "typeorm": "typeorm-ts-node-commonjs",
    "migration:generate": "typeorm migration:generate",
    "migration:run": "typeorm migration:run",
    "migration:revert": "typeorm migration:revert"
  }
}
```

## Base de Données - Migrations TypeORM

### Exemple de Migration
```typescript
// database/migrations/1234567890-CreateUsersTable.ts
import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateUsersTable1234567890 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'users',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            default: 'uuid_generate_v4()',
          },
          {
            name: 'email',
            type: 'varchar',
            isUnique: true,
          },
          {
            name: 'password_hash',
            type: 'varchar',
          },
          {
            name: 'first_name',
            type: 'varchar',
          },
          {
            name: 'last_name',
            type: 'varchar',
          },
          {
            name: 'phone',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'role',
            type: 'enum',
            enum: ['customer', 'admin', 'staff'],
            default: "'customer'",
          },
          {
            name: 'email_verified',
            type: 'boolean',
            default: false,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('users');
  }
}
```

## Guide de Démarrage Rapide

### 1. Cloner et Installer
```bash
# Installer les dépendances frontend
cd frontend
npm install

# Installer les dépendances backend
cd ../backend
npm install
```

### 2. Configuration Base de Données
```bash
# Créer la base de données PostgreSQL
createdb resto_db

# Exécuter les migrations
cd backend
npm run migration:run
```

### 3. Lancer le Développement
```bash
# Terminal 1 - Backend
cd backend
npm run start:dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 4. Accès
- Frontend : http://localhost:5173 (Vite)
- Backend API : http://localhost:3000/api
- Swagger API Docs : http://localhost:3000/api/docs

## Bonnes Pratiques

### Frontend
- Utiliser des composants fonctionnels avec hooks
- TypeScript strict pour la sécurité des types
- Gestion d'état avec Redux Toolkit ou Zustand
- Validation de formulaires avec react-hook-form + zod
- Gestion des erreurs avec try/catch et error boundaries
- Tests unitaires avec Jest et React Testing Library

### Backend
- Architecture modulaire NestJS
- DTOs pour validation des données
- Guards pour l'authentification et autorisation
- Interceptors pour transformation des réponses
- Exception filters pour gestion d'erreurs
- Services pour la logique métier
- Repository pattern avec TypeORM

### Base de Données
- Migrations pour versionner le schéma
- Index sur colonnes fréquemment requêtées
- Relations bien définies avec foreign keys
- Soft delete pour données importantes
- Timestamps automatiques (created_at, updated_at)

