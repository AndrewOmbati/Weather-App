const cityInput  = document.getElementById("cityInput");
const searchBtn  = document.getElementById("searchBtn");
const loadingDiv = document.getElementById("loading");
const resultDiv  = document.getElementById("weatherResult");
const errorDiv   = document.getElementById("errorMsg");
const cityNameEl = document.getElementById("cityName");
const tempEl     = document.getElementById("temp");
const windEl     = document.getElementById("wind");

function showLoading(show) {
  loadingDiv.classList.toggle("hidden", !show);
}

function showError(msg) {
  errorDiv.textContent = msg;
  errorDiv.classList.remove("hidden");
  resultDiv.classList.add("hidden");
}

function clearError() {
  errorDiv.textContent = "";
  errorDiv.classList.add("hidden");
}

async function fetchWeather() {
  const city = cityInput.value.trim();
  clearError();
  resultDiv.classList.add("hidden");

  if (!city) {
    showError("Please enter a city.");
    return;
  }

  try {
    showLoading(true);

    // Geocoding
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      showError("City not found.");
      return;
    }

    const place = geoData.results[0];

    // Weather
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,wind_speed_10m`
    );
    const weatherData = await weatherRes.json();

    const current = weatherData.current;

    cityNameEl.textContent = place.name;
    tempEl.textContent = current.temperature_2m;
    windEl.textContent = current.wind_speed_10m;

    resultDiv.classList.remove("hidden");
  } catch {
    showError("Unable to fetch weather data.");
  } finally {
    showLoading(false);
  }
}

searchBtn.addEventListener("click", fetchWeather);
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") fetchWeather();
});
