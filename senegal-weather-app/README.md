# 🌤️ Météo Sénégal - Angular

Application web moderne permettant de consulter les prévisions météorologiques en temps réel pour n'importe quelle ville du Sénégal (et du monde) en utilisant l'API **OpenWeatherMap**.

## Fonctionnalités

- **Recherche par ville** - Consultez la météo de Dakar, Thiès, Saint-Louis, etc.
- **Données en temps réel** - Température, humidité, vitesse du vent
- **Interface responsive** - Adaptée mobile, tablette et desktop
- **Gestion d'erreurs** - Alertes conviviales

## Installation

```bash
npm install
```

## Configuration

1. Obtenez une clé API gratuite sur [OpenWeatherMap](https://openweathermap.org/api)
2. Ouvrez `src/app/services/weather.service.ts`
3. Remplacez `YOUR_API_KEY` par votre clé API (ligne 8)

## Démarrage

```bash
npm start
```

L'application sera disponible sur `http://localhost:4200`

## Structure du Projet

```
src/app/
├── components/
│   ├── search-bar/       # Composant de recherche
│   └── weather-card/     # Composant d'affichage météo
├── models/
│   └── weather.model.ts  # Interfaces TypeScript
├── services/
│   └── weather.service.ts # Service API
└── app.ts                # Composant principal
```

## Technologies

- Angular 21
- TypeScript
- RxJS
- HttpClient
- OpenWeatherMap API
