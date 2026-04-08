# 🌤️ Senegal Weather App - Angular

Une application web moderne et responsive permettant de consulter les prévisions météorologiques en temps réel pour n'importe quelle ville du Sénégal (et du monde) en utilisant l'API **OpenWeatherMap**.

## 📋 Table des Matières
- [Description du Projet](#description-du-projet)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies Utilisées](#-technologies-utilisées)
- [Installation et Configuration](#-installation-et-configuration)
- [Architecture du Projet](#-architecture-du-projet)
- [Guide d'utilisation](#-guide-dutilisations)
- [Auteur](#-auteur)

---

## 📝 Description du Projet
Ce projet a été réalisé dans le cadre d'un apprentissage pratique du framework **Angular**. L'objectif principal est de démontrer la capacité à :
1. Consommer une API REST externe via `HttpClient`.
2. Manipuler des données asynchrones avec **RxJS**.
3. Créer une interface utilisateur dynamique et interactive.
4. Gérer les erreurs de requêtes et les états de chargement.

## ✨ Fonctionnalités
* **Recherche par ville :** Saisie dynamique pour consulter la météo de Dakar, Thiès, Saint-Louis, etc......
* **Données en temps réel :**
    * Température actuelle (°C).
    * Conditions météorologiques (Ciel dégagé, Pluie, etc.).
    * Taux d'humidité et vitesse du vent.
* **Interface Visuelle :** Affichage d'icônes météo officielles fournies par l'API.
* **Gestion d'Erreurs :** Alertes conviviales en cas de ville introuvable ou de problème de connexion.
* **Design Responsive :** Entièrement adaptable sur mobile, tablette et desktop.

## 🛠️ Technologies Utilisées
* **Framework :** [Angular derniere version](https://angular.io/)
* **Langage :** TypeScript
* **Consommation API :** HttpClient Module
* **Stylisation :** CSS3 / Flexbox 
* **API Source :** [OpenWeatherMap API](https://openweathermap.org/)

## ⚙️ Installation et Configuration

### 1. Prérequis
Assurez-vous d'avoir installé les éléments suivants :
* [Node.js](https://nodejs.org/) (v16.x ou supérieur)
* [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)

### 2. Clonage et Installation
```bash
# Cloner le dépôt
git clone [https://github.com/votre-username/senegal-weather-app.git](https://github.com/votre-username/senegal-weather-app.git)

# Accéder au projet
cd senegal-weather-app

# Installer les dépendances
npm install