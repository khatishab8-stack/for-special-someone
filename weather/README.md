# 🌤️ Weather Dashboard

A modern, responsive weather dashboard that fetches real-time weather data from the Open-Meteo API (completely free, no API key required!).

## Features

✅ **Real-time Weather Data**
- Current temperature, humidity, wind speed, and pressure
- Weather conditions with emoji icons
- "Feels like" temperature

✅ **5-Day Forecast**
- Daily weather predictions
- Min/max temperatures
- Weather conditions and icons

✅ **Location Services**
- Search for any city in the world
- Get weather for your current location (with permission)
- Reverse geocoding to show location names

✅ **Saved Cities**
- Save up to 5 favorite cities
- Quick access to previously searched locations
- Remove cities from saved list

✅ **Beautiful UI**
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Weather-specific emoji icons
- Modern gradient backgrounds
- Loading states and error handling

## Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling with animations
- **JavaScript (ES6)** - Logic and API integration
- **Open-Meteo API** - Free weather data (no API key needed!)
- **Geocoding API** - City name to coordinates conversion

## API Used

### Open-Meteo
- **Weather Data**: `https://api.open-meteo.com/v1/forecast`
- **Geocoding**: `https://geocoding-api.open-meteo.com/v1/search`
- **Free Tier**: No API key required, generous rate limits
- **Documentation**: https://open-meteo.com/

## Weather Codes

The dashboard correctly interprets WMO weather codes:
- 0: Clear sky ☀️
- 1-2: Partly cloudy ⛅
- 3: Overcast ☁️
- 45-48: Foggy 🌫️
- 51-67: Rain 🌧️
- 71-86: Snow ❄️
- 80-82: Rain showers 🌦️
- 95-99: Thunderstorm ⛈️

## How to Use

1. **Search for a City**: Type a city name and click "Search"
2. **Use Your Location**: Click "📍 My Location" to get weather for your current location
3. **Save Favorites**: Searched cities are automatically saved
4. **Quick Access**: Click saved cities to instantly load their weather

## Local Storage

The app stores your last 5 searched cities in browser local storage for quick access.

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support

## Installation

1. Clone the repository
2. Navigate to the `weather` folder
3. Open `index.html` in your browser
4. No build process or API keys required!

## Features Coming Soon

- 🔄 Hour-by-hour forecast
- 📊 Air quality index
- 🗓️ Extended forecast (14 days)
- 🌙 UV index and UV warning
- 🌊 Sea level pressure visualization
- 📱 Progressive Web App (PWA)

## License

Free to use and modify for personal projects.

## Credits

- Weather data: [Open-Meteo](https://open-meteo.com/)
- Geocoding: [Open-Meteo Geocoding](https://geocoding-api.open-meteo.com/)
