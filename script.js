const apiKey = "693f7a90557e8762c1fae090b7d764a5"; 

const searchBtn = document.getElementById("searchBtn");
const locBtn = document.getElementById("locBtn");
const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");
const description = document.getElementById("description");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const message = document.getElementById("message");
const weatherCard = document.getElementById("weatherCard");

async function getWeather(city) {
  message.textContent = "Fetching weather data...";
  weatherCard.classList.add("hidden");

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found!");
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    message.textContent = error.message;
  }
}

async function getWeatherByLocation(lat, lon) {
  message.textContent = "Fetching weather data...";
  weatherCard.classList.add("hidden");

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Unable to fetch location weather!");
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    message.textContent = error.message;
  }
}

function displayWeather(data) {
  message.textContent = "";

  cityName.textContent = `${data.name}, ${data.sys.country}`;
  description.textContent = data.weather[0].description
    .split(" ")
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(" ");
  temperature.textContent = `${Math.round(data.main.temp)}°C`;
  humidity.textContent = `Humidity: ${data.main.humidity}%`;
  wind.textContent = `Wind Speed: ${data.wind.speed} m/s`;

  weatherCard.classList.remove("hidden");
}

// Event Listeners
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
    cityInput.value = "";
  } else {
    message.textContent = "Please enter a city name!";
  }
});

locBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        getWeatherByLocation(latitude, longitude);
      },
      () => {
        message.textContent = "Unable to fetch your location.";
      }
    );
  } else {
    message.textContent = "Geolocation not supported in this browser.";
  }
});
