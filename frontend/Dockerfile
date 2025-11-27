FROM node:18-alpine

WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le reste du code
COPY . .

# Vérifier l'installation de Tailwind
RUN npm list tailwindcss autoprefixer postcss || npm install tailwindcss autoprefixer postcss

# Exposer le port
EXPOSE 5173

# Commande par défaut
CMD ["npm", "run", "dev", "--", "--host"]

