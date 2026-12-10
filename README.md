# 🌿 FloraDesk — Gestion de Pépinière & Météo Agricole

**FloraDesk** est une application web moderne conçue pour aider les gestionnaires de pépinières à piloter leur stock de plantes en temps réel, suivre la valeur financière de leur inventaire et consulter la météo agricole en direct avec des recommandations d'arrosage automatiques.

---

## ✨ Fonctionnalités Principales

- **Tableau de bord (KPIs en direct)** : Calcul automatique du nombre de références en stock, de la quantité totale d'unités et de la valeur financière globale (`DH`).
- **Gestion complète de l'inventaire (CRUD)** :
  - **Ajouter** une nouvelle plante via une fenêtre modale interactive.
  - **Consulter** les plantes sous forme de cartes responsives avec indicateurs visuels d'alerte (*Stock critique* si quantité $\le 5$).
  - **Modifier** les informations d'une plante existante.
  - **Supprimer** une plante avec confirmation utilisateur.
- **Recherche, Filtrage & Tri dynamiques** :
  - Recherche instantanée par nom commun ou nom scientifique.
  - Filtrage par catégorie (*Plante d'intérieur, Aromatique, Arbre fruitier, Succulente, Plante ornementale*).
  - Tri multicritère (Alphabétique A→Z / Z→A, Prix croissant / décroissant, Stock croissant / décroissant).
- **Validation stricte des formulaires** : Contrôle des saisies côté client via des expressions régulières (`RegEx`) avant toute mise à jour de l'état.
- **Météo Agricole en Direct (API Open-Meteo)** :
  - Géocodage et récupération de la météo actuelle pour n'importe quelle ville (température, vent, précipitations, humidité).
  - Génération automatique de conseils d'arrosage adaptés aux conditions climatiques.

---

## 🛠️ Stack Technique

- **Structure** : HTML5 sémantique & accessible (`ARIA`)
- **Style** : Tailwind CSS (via CDN) — Design responsive *Mobile-First*
- **Logique** : JavaScript Vanilla (ES6+ Modules : `import` / `export`, `async` / `await`, `Fetch API`, manipulation du DOM et délégation d'événements)
- **Données & APIs** :
  - `plants.json` pour le catalogue initial
  - [Open-Meteo Geocoding & Weather Forecast API](https://open-meteo.com/) (sans clé API requise)

---

## 📁 Architecture du Projet

```text
floradesk/
├── index.html        # Structure de l'interface, modale et intégration Tailwind CSS
├── plants.json       # Base de données initiale des plantes (JSON)
├── app.js            # Point d'entrée, gestion de l'état et des événements (CRUD, filtres, tri)
├── api.js            # Appels asynchrones (chargement de plants.json et requêtes Open-Meteo)
├── ui.js             # Rendu dynamique du DOM (cartes plantes, KPIs, bloc météo)
├── validation.js     # Règles de validation des formulaires via RegEx
└── README.md         # Documentation du projet