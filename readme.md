📘 CodeAlpha — Projet n°1
🛒 Mini Application E-Commerce (Node.js, Express, EJS, MongoDB)

Ce projet est le premier projet du stage Full Stack chez CodeAlpha.
Il consiste à développer une application e-commerce complète, regroupant :

Un catalogue produits

Un système de panier dynamique

Une gestion des commandes

Un rendu frontend avec EJS

Un backend structuré avec Express

Une base de données MongoDB

L’utilisation des sessions pour gérer le panier

Des flash messages

Une API propre pour les opérations panier/commande

Ce projet simule le fonctionnement d’un petit magasin en ligne.

🚀 Fonctionnalités principales
🛍️ 1. Gestion des produits

Affichage de la liste des produits

Affichage des détails d’un produit

Ajout au panier

Prix, stock, visuels, description

Technos utilisées :

Express routes : /products

Controller dédié : productController.js

Modèle Mongoose : Product

🧺 2. Panier (Cart System)

Le panier est stocké dans la session utilisateur (req.session.cart).

Fonctionnalités :

✔ Ajouter un produit au panier
✔ Vérifier si un produit est déjà présent
✔ Incrémenter / décrémenter une quantité
✔ Supprimer un article
✔ Calcul automatique du total
✔ Affichage dynamique via EJS + JavaScript

Les données d’un article dans le panier :
{
  id: <id du produit>,
  name: "Nom du produit",
  price: 99.99,
  quantity: 1
}


Le choix d’utiliser la session permet de :

garder le panier même sans être connecté

éviter d’écrire dans la base inutilement

garantir rapidité et simplicité

🧾 3. Commandes (Orders)

Lors du paiement, une commande est créée depuis le panier.

Champs d’une commande :
{
  userId,
  products: [
    {
      productId,
      name,
      price,
      quantity
    }
  ],
  total,
  status: "pending",
  createdAt,
  modifiedAt
}

Processus de checkout :

Vérification que le panier n’est pas vide

Formatage propre des produits

Sauvegarde dans MongoDB

Remise à zéro du panier

Retour JSON au frontend

🎨 4. Frontend (EJS)

Le frontend utilise EJS comme moteur de rendu :

Header avec icône du panier

Liste des produits (products.ejs)

Page Panier (cart.ejs)

Page Commandes (orders.ejs)

Utilisation dynamique des classes :

.nb-commandes

.createdAt

Le JavaScript côté client met à jour :

la quantité

le total

la date formatée

le badge du nombre de commandes

📂 Structure du projet
codealpha-project-1/
│── server.js
│── package.json
│── /routes
│     ├── productRoutes.js
│     ├── cartRoutes.js
│     ├── orderRoutes.js
│── /controllers
│     ├── productController.js
│     ├── cartController.js
│     ├── orderController.js
│── /models
│     ├── Product.js
│     ├── Order.js
│── /views
│     ├── layout.ejs
│     ├── products.ejs
│     ├── cart.ejs
│     ├── orders.ejs
│── /public
│     ├── /css
│     ├── /js
│     ├── /images

🛠️ Technologies utilisées
Domaine	Technologie
Backend	Node.js, Express
Frontend	HTML, CSS, JavaScript, EJS
Base de données	MongoDB, Mongoose
Sessions	express-session
Flash messages	connect-flash
API	REST (JSON)
⚙️ Installation & Lancement
1️⃣ Installer les dépendances
npm install

2️⃣ Configurer MongoDB

Créer un fichier .env :

MONGO_URI=mongodb://localhost:27017/codealpha-project-1

3️⃣ Lancer le serveur
npm start


➡️ Application disponible sur :
http://localhost:3000