# GestionLivresMobile

## Description

Application mobile NativeScript permettant à un utilisateur authentifié de gérer une liste de livres personnels à partir d'une API REST sécurisée avec JWT.

L'application permet de se connecter, consulter ses livres, ajouter un livre, afficher le détail d'un livre, modifier un livre, supprimer un livre et se déconnecter.

---

## Technologies utilisées

- NativeScript
- Angular 20
- TypeScript
- FastAPI
- API REST
- JWT Authentication

---

## Installation

```bash
npm install
```

---

## Lancement

### Android

```bash
npx ns run android
```

### iOS

```bash
npx ns run ios
```

---

## URL de l'API

```text
http://10.0.2.2:8000
```

---

## Utilisateur de test

Courriel :

```text
larry123@test.com
```

Mot de passe :

```text
123456
```

---

## Fonctionnalités réalisées

- Création d'un utilisateur avec Swagger/Postman
- Connexion utilisateur
- Gestion du jeton JWT
- Affichage de la liste des livres
- Ajout d'un livre
- Consultation du détail d'un livre
- Modification d'un livre
- Suppression d'un livre (bonus)
- Déconnexion
- Gestion des erreurs principales
- Protection des routes

---

## Routes utilisées

### Authentification

| Méthode | Route |
|---------|--------|
| POST | /auth/register |
| POST | /auth/login |

### Livres

| Méthode | Route |
|---------|--------|
| GET | /books |
| GET | /books/:id |
| POST | /books |
| PUT | /books/:id |
| DELETE | /books/:id |

---

## Gestion de l'authentification

L'application utilise un jeton JWT retourné par l'API lors de la connexion.

Exemple d'en-tête utilisé :

```http
Authorization: Bearer <token>
```

Les routes protégées nécessitent l'authentification :

- Liste des livres
- Détail d'un livre
- Ajout d'un livre
- Modification d'un livre
- Suppression d'un livre

---

## Fonctionnalités non terminées

Aucune.

Toutes les fonctionnalités obligatoires ont été réalisées.

---

## Fonctionnalités bonus

- Suppression d'un livre avec confirmation
- Gestion des états de chargement
- Messages d'erreur personnalisés
- Protection des écrans après déconnexion

---

## Auteur

Larry Wadja

Projet réalisé dans le cadre de l'examen NativeScript – Application mobile connectée à une API REST.