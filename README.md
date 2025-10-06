# 🔐 Face ID Attendance System

Un système moderne de gestion des présences utilisant la reconnaissance faciale, développé avec React, Node.js, Express et Prisma.

## 📋 Table des matières

- [Aperçu](#-aperçu)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies utilisées](#-technologies-utilisées)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Utilisation](#-utilisation)
- [API Documentation](#-api-documentation)
- [Structure du projet](#-structure-du-projet)
- [Contribution](#-contribution)
- [Licence](#-licence)

## 🎯 Aperçu

Face ID Attendance est une solution complète pour la gestion des présences basée sur la reconnaissance faciale. Le système permet aux utilisateurs de s'enregistrer et de pointer en utilisant leur visage comme moyen d'authentification biométrique.

### Démonstration

![Face ID Demo](./demo.gif)

## ✨ Fonctionnalités

### 🔐 Authentification

- **Inscription par reconnaissance faciale** - Enregistrement sécurisé du profil biométrique
- **Connexion traditionnelle** - Email et mot de passe
- **Connexion par Face ID** - Authentification instantanée par reconnaissance faciale
- **Sécurité renforcée** - Chiffrement des mots de passe avec bcrypt

### 👤 Gestion des utilisateurs

- **Profils utilisateur complets** - Nom, email, données biométriques
- **Interface moderne** - Design épuré avec shadcn/ui et Tailwind CSS
- **Formulaires intelligents** - Validation en temps réel
- **États de chargement** - Feedback utilisateur optimal

### 📊 Système de présence

- **Pointage automatique** - Enregistrement des heures d'arrivée
- **Historique complet** - Suivi des présences par utilisateur
- **Base de données relationnelle** - Gestion efficace avec Prisma et PostgreSQL

### 🎨 Interface utilisateur

- **Design responsive** - Compatible mobile et desktop
- **Composants réutilisables** - Architecture modulaire avec shadcn/ui
- **Animations fluides** - Transitions et interactions modernes
- **Thème cohérent** - Palette de couleurs professionnelle

## 🛠 Technologies utilisées

### Frontend (faceid-client)

- **React 19** - Bibliothèque UI moderne
- **Vite** - Outil de build ultra-rapide
- **Tailwind CSS** - Framework CSS utilitaire
- **shadcn/ui** - Composants UI modernes
- **face-api.js** - Reconnaissance faciale en JavaScript
- **Axios** - Client HTTP pour les requêtes API
- **Lucide React** - Icônes vectorielles

### Backend (faceid-attendance)

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web minimaliste
- **Prisma** - ORM moderne pour TypeScript/JavaScript
- **PostgreSQL** - Base de données relationnelle
- **bcryptjs** - Chiffrement des mots de passe
- **JWT** - Authentification par tokens
- **CORS** - Gestion des requêtes cross-origin

### Reconnaissance faciale

- **TensorFlow.js** - Machine learning dans le navigateur
- **face-api.js** - Détection et reconnaissance faciale
- **Models pré-entraînés** - Détecteur de visage, landmarks, reconnaissance

## 🏗 Architecture

```
┌─────────────────┐    HTTP/REST    ┌─────────────────┐
│   React Client  │ ◄─────────────► │  Express Server │
│   (Port 5176)   │                 │   (Port 4000)   │
└─────────────────┘                 └─────────────────┘
         │                                    │
         │                                    │
    ┌────▼────┐                          ┌───▼────┐
    │face-api │                          │ Prisma │
    │   .js   │                          │  ORM   │
    └─────────┘                          └───┬────┘
                                             │
                                        ┌────▼────┐
                                        │PostgreSQL│
                                        │Database │
                                        └─────────┘
```

## 🚀 Installation

### Prérequis

- **Node.js** (v18 ou supérieur)
- **npm** ou **yarn**
- **PostgreSQL** (v12 ou supérieur)
- **Git**

### 1. Cloner le repository

```bash
git clone https://github.com/votre-username/faceid-attendance.git
cd faceid-attendance
```

### 2. Installation du backend

```bash
cd faceid-attendance
npm install
```

### 3. Installation du frontend

```bash
cd ../faceid-client
npm install
```

## ⚙️ Configuration

### 1. Configuration de la base de données

Créez un fichier `.env` dans le dossier `faceid-attendance` :

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/faceid_db"

# JWT Secret
JWT_SECRET="votre_jwt_secret_tres_securise"

# Server Configuration
PORT=4000
```

### 2. Configuration de Prisma

```bash
cd faceid-attendance
npx prisma generate
npx prisma db push
```

### 3. Modèles Face API

Les modèles de reconnaissance faciale sont déjà inclus dans `faceid-client/public/models/`:

- `tiny_face_detector_model` - Détection de visages
- `face_landmark_68_model` - Points de repère faciaux
- `face_recognition_model` - Reconnaissance faciale

## 🎮 Utilisation

### 1. Démarrer le backend

```bash
cd faceid-attendance
npm start
```

Le serveur sera accessible sur `http://localhost:4000`

### 2. Démarrer le frontend

```bash
cd faceid-client
npm run dev
```

L'application sera accessible sur `http://localhost:5176`

### 3. Utilisation de l'application

1. **Inscription** : Créez un compte avec nom, email et capture faciale
2. **Connexion** : Utilisez email/mot de passe ou reconnaissance faciale
3. **Pointage** : Les connexions par Face ID enregistrent automatiquement les présences

## 📡 API Documentation

### Endpoints principaux

#### Authentification

```http
POST /register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "motdepasse123",
  "faceDescriptor": [0.123, -0.456, ...] // Descripteur facial
}
```

```http
POST /login
Content-Type: application/json

{
  "faceDescriptor": [0.123, -0.456, ...] // Pour Face ID
}
```

```http
POST /login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "motdepasse123"
}
```

#### Utilisateurs

```http
GET /users
Authorization: Bearer <token>
```

#### Présences

```http
GET /attendances/:userId
Authorization: Bearer <token>
```

## 📂 Structure du projet

```
faceid-attendance/
├── faceid-client/                 # Application React
│   ├── public/
│   │   └── models/               # Modèles face-api.js
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/            # Composants d'authentification
│   │   │   │   ├── RegisterForm.jsx
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   └── FaceIdCapture.jsx
│   │   │   └── ui/              # Composants UI shadcn/ui
│   │   │       ├── button.jsx
│   │   │       ├── input.jsx
│   │   │       ├── label.jsx
│   │   │       └── card.jsx
│   │   ├── lib/
│   │   │   └── utils.js         # Utilitaires
│   │   ├── App.jsx              # Composant principal
│   │   └── main.jsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── faceid-attendance/             # API Express
│   ├── prisma/
│   │   ├── schema.prisma        # Schéma de base de données
│   │   └── migrations/
│   ├── server.js                # Serveur Express
│   ├── prismaClient.js          # Configuration Prisma
│   └── package.json
│
└── README.md                     # Documentation
```

## 🔐 Sécurité

### Mesures de sécurité implémentées

- **Chiffrement des mots de passe** avec bcryptjs
- **Authentification JWT** pour les sessions
- **Validation des données** côté client et serveur
- **CORS configuré** pour les requêtes cross-origin
- **Données biométriques chiffrées** en base de données

### Recommandations

- Utilisez des mots de passe forts
- Configurez HTTPS en production
- Surveillez les tentatives de connexion
- Sauvegardez régulièrement la base de données

## 🧪 Tests

```bash
# Tests frontend
cd faceid-client
npm run test

# Tests backend
cd faceid-attendance
npm run test
```

## 📈 Performance

### Optimisations incluses

- **Code splitting** automatique avec Vite
- **Lazy loading** des composants
- **Compression des modèles** face-api.js
- **Cache des requêtes** avec Axios
- **Optimisation des images** et ressources

## 🤝 Contribution

Les contributions sont les bienvenues ! Voici comment contribuer :

1. **Fork** le projet
2. Créez une **branche** pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. **Committez** vos changements (`git commit -m 'Add AmazingFeature'`)
4. **Pushez** sur la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une **Pull Request**

### Directives de contribution

- Suivez les conventions de code existantes
- Ajoutez des tests pour les nouvelles fonctionnalités
- Mettez à jour la documentation si nécessaire
- Respectez les standards ESLint

## 📝 Changelog

### Version 1.0.0 (2025-10-06)

- ✨ Interface utilisateur moderne avec shadcn/ui
- 🔐 Système d'authentification complet (Email + Face ID)
- 📊 Gestion des présences avec base de données
- 🎨 Design responsive avec Tailwind CSS
- 🔧 Architecture modulaire et scalable

## 🐛 Problèmes connus

- Les modèles face-api.js peuvent être lents sur les appareils moins puissants
- La reconnaissance faciale nécessite un bon éclairage
- Compatibilité limitée avec certains navigateurs anciens

## 📧 Support

Pour toute question ou problème :

- 📧 **Email** : support@faceid-attendance.com
- 🐛 **Issues** : [GitHub Issues](https://github.com/votre-username/faceid-attendance/issues)
- 📖 **Documentation** : [Wiki](https://github.com/votre-username/faceid-attendance/wiki)

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

<div align="center">
  <strong>Développé avec ❤️ par l'équipe Face ID Attendance</strong>
</div>

<div align="center">
  <a href="#-face-id-attendance-system">⬆️ Retour en haut</a>
</div>
