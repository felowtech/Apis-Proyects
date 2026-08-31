import { API_KEY } from "./config.js";

const searchForm = document.querySelector("#search-form");
const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-button");
const statusMessage = document.querySelector("#status-message");
const weatherCard = document.querySelector("#weather-card");
const cityName = document.querySelector("#city-name");
const temperature = document.querySelector("#temperature");
const description = document.querySelector("#description");
const weatherIcon = document.querySelector("#weather-icon");
const feelsLike = document.querySelector("#feels-like");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");

const geocodingUrl = "https://api.openweathermap.org/geo/1.0/direct";
const weatherUrl = "https://api.openweathermap.org/data/2.5/weather";

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchWeather();
});

async function searchWeather() {
  const city = cityInput.value.trim();

  if (!city) {
    showStatus("Escribe el nombre de una ciudad para comenzar.", "error");
    weatherCard.classList.add("hidden");
    cityInput.focus();
    return;
  }

  if (API_KEY === "TU_API_KEY_AQUI") {
    showStatus("Configura tu API key en js/config.js antes de buscar.", "error");
    return;
  }

  setLoadingState(true);

  try {
    const location = await getCityCoordinates(city);
    const weather = await getCurrentWeather(location.lat, location.lon);
    renderWeather(weather, location);
  } catch (error) {
    showStatus(error.message, "error");
    weatherCard.classList.add("hidden");
  } finally {
    setLoadingState(false);
  }
}

async function getCityCoordinates(city) {
  const url = `${geocodingUrl}?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("No se pudo consultar la ubicación. Inténtalo de nuevo.");
  }

  const locations = await response.json();

  if (!Array.isArray(locations) || locations.length === 0) {
    throw new Error("No encontramos esa ciudad. Revisa el nombre e inténtalo de nuevo.");
  }

  return locations[0];
}

async function getCurrentWeather(latitude, longitude) {
  const url = `${weatherUrl}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("La API del clima no está disponible en este momento.");
  }

  const weather = await response.json();

  if (!weather || !weather.main || !Array.isArray(weather.weather) || weather.weather.length === 0) {
    throw new Error("La respuesta del clima está vacía o no tiene un formato válido.");
  }

  return weather;
}

function renderWeather(weather, location) {
  const weatherDescription = weather.weather?.[0]?.description || "Sin descripción";
  const weatherCondition = weather.weather?.[0]?.main || "Clear";
  const temperatureInCelsius = kelvinToCelsius(weather.main.temp);
  const feelsLikeInCelsius = kelvinToCelsius(weather.main.feels_like);

  cityName.textContent = `${location.name}, ${location.country}`;
  temperature.textContent = temperatureInCelsius;
  description.textContent = weatherDescription;
  weatherIcon.textContent = getWeatherIcon(weatherCondition);
  feelsLike.textContent = `${feelsLikeInCelsius} °C`;
  humidity.textContent = `${weather.main.humidity}%`;
  wind.textContent = `${weather.wind.speed} m/s`;

  statusMessage.classList.add("hidden");
  weatherCard.classList.remove("hidden");
}

function kelvinToCelsius(value) {
  return Math.round((value - 273.15) * 10) / 10;
}

function getWeatherIcon(condition) {
  const icons = {
    Clear: "☀",
    Clouds: "☁",
    Rain: "☂",
    Drizzle: "☂",
    Thunderstorm: "ϟ",
    Snow: "❄",
    Mist: "≋",
    Smoke: "≋",
    Haze: "≋",
    Dust: "≋",
    Fog: "≋"
  };

  return icons[condition] || "☀";
}

function setLoadingState(isLoading) {
  searchButton.disabled = isLoading;
  searchButton.querySelector("span").textContent = isLoading ? "Buscando..." : "Buscar";
  statusMessage.classList.toggle("hidden", !isLoading);
  statusMessage.classList.toggle("loading", isLoading);
  statusMessage.classList.remove("error");
  statusMessage.innerHTML = isLoading
    ? '<span class="status-icon" aria-hidden="true">◌</span><span>Cargando...</span>'
    : statusMessage.innerHTML;
  weatherCard.classList.toggle("hidden", isLoading);
}

function showStatus(message, type = "") {
  statusMessage.className = `status-message ${type}`.trim();
  statusMessage.innerHTML = `<span class="status-icon" aria-hidden="true">${type === "error" ? "!" : "◎"}</span><span>${message}</span>`;
}
