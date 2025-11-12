# StockUs - Application de Gestion de Stock

Une application web simple et moderne pour la gestion de stock, destinée aux commerçants et artisans.

## 🚀 Fonctionnalités

### ✅ Fonctionnalités implémentées

- **Gestion des produits** : CRUD complet avec nom, référence, quantité, seuil d'alerte, catégorie
- **Historique des mouvements** : Traçabilité complète des entrées et sorties de stock
- **Alertes de stock bas** : Signalement visuel des produits sous le seuil d'alerte
- **Interface responsive** : Compatible mobile et desktop
- **Recherche et filtrage** : Par nom, référence, catégorie
- **Tableau de bord** : Vue d'ensemble avec statistiques
- **API REST** : Back-end Symfony avec endpoints JSON

### 🔄 Fonctionnalités à venir

- Export Excel/CSV
- Authentification utilisateur
- Notifications par email
- Gestion des fournisseurs
- Rapports avancés

## 🛠️ Technologies utilisées

- **Back-end** : Symfony 6.4 + Doctrine ORM
- **Front-end** : React 18 + Bootstrap 5
- **Base de données** : SQLite (développement) / PostgreSQL (production)
- **API** : REST JSON

## 📋 Prérequis

- PHP 8.1+
- Composer
- Symfony CLI (optionnel)

## 🚀 Installation et lancement

### 1. Cloner le projet
```bash
git clone <repository-url>
cd StockUs
```

### 2. Installer les dépendances
```bash
composer install
```

### 3. Configurer la base de données

Créer le fichier `.env.local` à la racine du projet :
```env
DATABASE_URL="sqlite:///%kernel.project_dir%/var/app.db"
```

### 4. Créer la base de données et les tables
```bash
# Créer le dossier var s'il n'existe pas
mkdir -p var

# Exécuter les migrations
php bin/console doctrine:migrations:migrate --no-interaction
```

### 5. Lancer le serveur de développement
```bash
# Avec Symfony CLI
symfony server:start

# Ou avec le serveur PHP intégré
php -S localhost:8000 -t public/
```

### 6. Accéder à l'application
Ouvrez votre navigateur et allez sur : `http://localhost:8000`

## 📁 Structure du projet

```
StockUs/
├── src/
│   ├── Controller/
│   │   ├── Api/
│   │   │   ├── ProductController.php    # API produits
│   │   │   └── StockMovementController.php  # API mouvements
│   │   └── MainController.php           # Contrôleur principal
│   ├── Entity/
│   │   ├── Product.php                  # Entité produit
│   │   └── StockMovement.php            # Entité mouvement
│   └── Repository/
│       ├── ProductRepository.php        # Repository produits
│       └── StockMovementRepository.php  # Repository mouvements
├── public/
│   ├── index.html                       # Page HTML principale
│   └── js/
│       └── app.js                       # Application React
├── templates/
│   └── main/
│       └── index.html.twig              # Template Twig
└── migrations/
    └── Version20241201000000.php        # Migration DB
```

## 🔌 API Endpoints

### Produits
- `GET /api/products` - Liste des produits
- `GET /api/products/{id}` - Détails d'un produit
- `POST /api/products` - Créer un produit
- `PUT /api/products/{id}` - Modifier un produit
- `DELETE /api/products/{id}` - Supprimer un produit
- `GET /api/products/low-stock` - Produits en stock bas
- `GET /api/products/categories` - Liste des catégories

### Mouvements de stock
- `GET /api/stock-movements` - Liste des mouvements
- `GET /api/stock-movements/{id}` - Détails d'un mouvement
- `POST /api/stock-movements` - Créer un mouvement
- `DELETE /api/stock-movements/{id}` - Supprimer un mouvement

## 🎯 Utilisation

### Ajouter un produit
1. Cliquez sur "Nouveau produit" dans la section Produits
2. Remplissez les informations (nom, référence, quantité, seuil d'alerte)
3. Cliquez sur "Créer"

### Ajouter un mouvement de stock
1. Dans la liste des produits, cliquez sur le bouton "+" d'un produit
2. Ou allez dans "Mouvements" et cliquez sur "Nouveau mouvement"
3. Sélectionnez le produit, le type (entrée/sortie), la quantité
4. Ajoutez un commentaire optionnel
5. Cliquez sur "Enregistrer"

### Surveiller les stocks
- Le tableau de bord affiche les alertes de stock bas
- Les produits en rouge dans la liste ont un stock inférieur au seuil
- Utilisez les filtres pour rechercher par nom ou catégorie

## 🔧 Configuration avancée

### Changer la base de données
Pour utiliser PostgreSQL en production, modifiez `DATABASE_URL` dans `.env.local` :
```env
DATABASE_URL="postgresql://user:password@localhost:5432/stockus"
```

### Ajouter des données de test
```bash
# Créer une fixture (optionnel)
php bin/console make:fixture
```

## 🐛 Dépannage

### Problème de base de données
```bash
# Supprimer et recréer la base
rm var/app.db
php bin/console doctrine:migrations:migrate
```

### Problème de cache
```bash
php bin/console cache:clear
```

### Problème de permissions
```bash
# Donner les permissions au dossier var
chmod -R 777 var/
```

## 📝 Notes de développement

- L'application utilise SQLite par défaut pour simplifier le développement
- Le front-end React est chargé via CDN pour éviter la complexité de build
- L'API retourne des réponses JSON standardisées
- Les validations sont gérées côté serveur et client

## 🤝 Contribution

1. Fork le projet
2. Créez une branche pour votre fonctionnalité
3. Committez vos changements
4. Poussez vers la branche
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.

---

**StockUs** - Une solution simple et efficace pour la gestion de stock 🚀 