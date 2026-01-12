# Monrovia Weather Dashboard 🌴☁️

A fully interactive, responsive weather app focused on **Monrovia, Liberia**, built with HTML, CSS, JavaScript, Chart.js, and OpenWeatherMap API.

## Features
- Live current weather + 5-day forecast (temperature chart)
- City search with debounce & localStorage persistence
- Toggle between list and chart views (saved preference)
- Loading spinner, detailed error handling (city not found, rate limits, network issues)
- Mobile-responsive design
- Optimized performance (conditional fetches, no redundant calls)

## Technologies
- HTML5 / CSS3
- Vanilla JavaScript (fetch, localStorage, debounce)
- Chart.js (for temperature line chart)
- OpenWeatherMap API (Current + Forecast endpoints)

## API Usage
- Endpoint: `https://api.openweathermap.org/data/2.5/weather` & `/forecast`
- Units: Metric (°C)
- Get your free key: https://openweathermap.org/api

**Note:** Replace `YOUR_API_KEY_HERE` in `script.js`

## Deployment
Live URL: https://monrovia-weather-dashboard.netlify.app  
Deployed on **Netlify** (free static hosting)  
- Drag-and-drop folder or connect GitHub repo
- Automatic HTTPS & CDN

## How to Run Locally
1. Clone/download this repo
2. Replace API key in `script.js`
3. Open `index.html` in browser

## Challenges & Learnings
- Handled API activation delays & rate limits
- Implemented debounce to prevent excessive fetches
- Added robust error messages & fallbacks
- Made it mobile-first for users in Liberia

This project solves a real-world need: Quick, visual weather insights for tropical cities like Monrovia (hazy Harmattan or rainy seasons).

Built by PRINCE AKPOBASA – Proud culmination of the full module series! 🚀