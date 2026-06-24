// Weather API using Open-Meteo (free, no API key required)
const OPEN_METEO_API = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';

// Weather emoji mapping
const weatherEmojis = {
    0: '☀️', // Clear
    1: '🌤️', // Mostly Clear
    2: '⛅', // Partly Cloudy
    3: '☁️', // Overcast
    45: '🌫️', // Foggy
    48: '🌫️', // Foggy
    51: '🌦️', // Light Drizzle
    53: '🌧️', // Moderate Drizzle
    55: '🌧️', // Heavy Drizzle
    61: '🌧️', // Slight Rain
    63: '🌧️', // Moderate Rain
    65: '⛈️', // Heavy Rain
    71: '❄️', // Slight Snow
    73: '❄️', // Moderate Snow
    75: '❄️', // Heavy Snow
    77: '❄️', // Snow Grains
    80: '🌦️', // Slight Rain Showers
    81: '🌧️', // Moderate Rain Showers
    82: '⛈️', // Violent Rain Showers
    85: '❄️', // Slight Snow Showers
    86: '❄️', // Heavy Snow Showers
    95: '⛈️', // Thunderstorm
    96: '⛈️', // Thunderstorm with Slight Hail
    99: '⛈️' // Thunderstorm with Heavy Hail
};

// Get weather description
function getWeatherDescription(code) {
    const descriptions = {
        0: 'Clear sky',
        1: 'Mainly clear',
        2: 'Partly cloudy',
        3: 'Overcast',
        45: 'Foggy',
        48: 'Depositing rime fog',
        51: 'Light drizzle',
        53: 'Moderate drizzle',
        55: 'Dense drizzle',
        61: 'Slight rain',
        63: 'Moderate rain',
        65: 'Heavy rain',
        71: 'Slight snow',
        73: 'Moderate snow',
        75: 'Heavy snow',
        77: 'Snow grains',
        80: 'Slight rain showers',
        81: 'Moderate rain showers',
        82: 'Violent rain showers',
        85: 'Slight snow showers',
        86: 'Heavy snow showers',
        95: 'Thunderstorm',
        96: 'Thunderstorm with slight hail',
        99: 'Thunderstorm with heavy hail'
    };
    return descriptions[code] || 'Unknown';
}

// Show loading state
function showLoading(show = true) {
    document.getElementById('loading').classList.toggle('hidden', !show);
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
    setTimeout(() => errorDiv.classList.add('hidden'), 5000);
}

// Search for city coordinates
async function getCityCoordinates(cityName) {
    try {
        const response = await fetch(`${GEOCODING_API}?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`);
        const data = await response.json();
        
        if (!data.results || data.results.length === 0) {
            showError(`City "${cityName}" not found. Please try another city.`);
            return null;
        }
        
        const result = data.results[0];
        return {
            name: result.name,
            country: result.country,
            lat: result.latitude,
            lon: result.longitude,
            admin: result.admin1
        };
    } catch (error) {
        console.error('Error fetching city coordinates:', error);
        showError('Failed to search for city. Please try again.');
        return null;
    }
}

// Fetch weather data
async function fetchWeatherData(lat, lon) {
    try {
        const response = await fetch(
            `${OPEN_METEO_API}?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,humidity,wind_speed_10m,apparent_temperature,pressure_msl&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto&forecast_days=5`
        );
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching weather data:', error);
        showError('Failed to fetch weather data. Please try again.');
        return null;
    }
}

// Display current weather
function displayCurrentWeather(weatherData, cityInfo) {
    const current = weatherData.current;
    const timezone = weatherData.timezone;
    
    // Format date and time
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    const dateStr = now.toLocaleDateString('en-US', options);
    
    // Update DOM
    document.getElementById('cityName').textContent = `${cityInfo.name}, ${cityInfo.country}`;
    document.getElementById('datetime').textContent = dateStr;
    document.getElementById('temperature').textContent = Math.round(current.temperature_2m);
    document.getElementById('humidity').textContent = `${current.humidity}%`;
    document.getElementById('windSpeed').textContent = `${Math.round(current.wind_speed_10m)} km/h`;
    document.getElementById('feelsLike').textContent = `${Math.round(current.apparent_temperature)}°C`;
    document.getElementById('pressure').textContent = `${Math.round(current.pressure_msl)} hPa`;
    
    const weatherCode = current.weather_code;
    document.getElementById('weatherIcon').textContent = weatherEmojis[weatherCode] || '🌤️';
    document.getElementById('weatherDescription').textContent = getWeatherDescription(weatherCode);
    
    document.getElementById('currentWeather').classList.remove('hidden');
}

// Display forecast
function displayForecast(weatherData) {
    const daily = weatherData.daily;
    const forecastCards = document.getElementById('forecastCards');
    forecastCards.innerHTML = '';
    
    for (let i = 1; i < daily.time.length; i++) {
        const date = new Date(daily.time[i]);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        const weatherCode = daily.weather_code[i];
        const maxTemp = Math.round(daily.temperature_2m_max[i]);
        const minTemp = Math.round(daily.temperature_2m_min[i]);
        
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-date">${dayName}</div>
            <div class="forecast-icon">${weatherEmojis[weatherCode] || '🌤️'}</div>
            <div class="forecast-temp">${maxTemp}° / ${minTemp}°</div>
            <div class="forecast-description">${getWeatherDescription(weatherCode)}</div>
        `;
        forecastCards.appendChild(card);
    }
    
    document.getElementById('forecast').classList.remove('hidden');
}

// Search weather
async function searchWeather() {
    const input = document.getElementById('searchInput').value.trim();
    if (!input) {
        showError('Please enter a city name.');
        return;
    }
    
    showLoading(true);
    document.getElementById('error').classList.add('hidden');
    
    const cityInfo = await getCityCoordinates(input);
    if (!cityInfo) {
        showLoading(false);
        return;
    }
    
    const weatherData = await fetchWeatherData(cityInfo.lat, cityInfo.lon);
    if (!weatherData) {
        showLoading(false);
        return;
    }
    
    showLoading(false);
    displayCurrentWeather(weatherData, cityInfo);
    displayForecast(weatherData);
    
    // Save to local storage
    saveCityToLocal(cityInfo);
    displaySavedCities();
    
    document.getElementById('searchInput').value = '';
}

// Get user's location weather
function getLocationWeather() {
    showLoading(true);
    document.getElementById('error').classList.add('hidden');
    
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser.');
        showLoading(false);
        return;
    }
    
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            
            // Reverse geocode to get city name
            try {
                const response = await fetch(
                    `${GEOCODING_API}?latitude=${lat}&longitude=${lon}&language=en&format=json`
                );
                const data = await response.json();
                const cityInfo = data.results[0] || { 
                    name: 'Your Location', 
                    country: 'Unknown',
                    lat: lat,
                    lon: lon
                };
                
                const weatherData = await fetchWeatherData(lat, lon);
                if (weatherData) {
                    showLoading(false);
                    displayCurrentWeather(weatherData, cityInfo);
                    displayForecast(weatherData);
                }
            } catch (error) {
                console.error('Error reverse geocoding:', error);
                showLoading(false);
                showError('Failed to get location weather.');
            }
        },
        (error) => {
            showLoading(false);
            showError('Failed to access your location. Please enable location services.');
            console.error('Geolocation error:', error);
        }
    );
}

// Save city to local storage
function saveCityToLocal(cityInfo) {
    let cities = JSON.parse(localStorage.getItem('weatherCities')) || [];
    const exists = cities.some(c => c.lat === cityInfo.lat && c.lon === cityInfo.lon);
    if (!exists) {
        cities.unshift(cityInfo);
        if (cities.length > 5) cities.pop();
        localStorage.setItem('weatherCities', JSON.stringify(cities));
    }
}

// Display saved cities
function displaySavedCities() {
    const cities = JSON.parse(localStorage.getItem('weatherCities')) || [];
    const container = document.getElementById('savedCities');
    
    if (cities.length === 0) {
        document.getElementById('savedCitiesSection').classList.add('hidden');
        return;
    }
    
    container.innerHTML = '';
    cities.forEach((city, index) => {
        const btn = document.createElement('button');
        btn.className = 'city-button';
        btn.innerHTML = `
            ${city.name}
            <button class="remove-btn" onclick="removeCity(${index})">✕</button>
        `;
        btn.onclick = (e) => {
            if (!e.target.classList.contains('remove-btn')) {
                loadCityWeather(city);
            }
        };
        container.appendChild(btn);
    });
    
    document.getElementById('savedCitiesSection').classList.remove('hidden');
}

// Load weather for saved city
async function loadCityWeather(cityInfo) {
    showLoading(true);
    const weatherData = await fetchWeatherData(cityInfo.lat, cityInfo.lon);
    showLoading(false);
    if (weatherData) {
        displayCurrentWeather(weatherData, cityInfo);
        displayForecast(weatherData);
    }
}

// Remove city from saved
function removeCity(index) {
    let cities = JSON.parse(localStorage.getItem('weatherCities')) || [];
    cities.splice(index, 1);
    localStorage.setItem('weatherCities', JSON.stringify(cities));
    displaySavedCities();
}

// Enter key to search
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchWeather();
    });
    displaySavedCities();
});
