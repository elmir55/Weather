const apiKey = "4d335492480d3a46ada3860b6d7b3a43"; 

const weatherForm = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.querySelector(".weather-icon i");
const errorMessage = document.getElementById("errorMessage");

weatherForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const city = cityInput.value.trim();

  if (city === "") return;

  getWeather(city);
});

async function getWeather(city) {
  try {
    errorMessage.style.display = "none";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`,
    );

    const data = await response.json();

    console.log(data);

    if (!response.ok) {
      throw new Error(data.message);
    }

    cityName.textContent = data.name;

    temperature.textContent = `${Math.round(data.main.temp)}°C`;

    description.textContent = data.weather[0].description;

    humidity.textContent = `${data.main.humidity}%`;

    wind.textContent = `${data.wind.speed} km/h`;

    changeWeatherIcon(data.weather[0].main);
  } catch (error) {
    console.log(error);

    errorMessage.style.display = "block";
    errorMessage.textContent = error.message;
  }
}

function changeWeatherIcon(weather) {
  weatherIcon.className = "";

  switch (weather) {
    case "Clear":
      weatherIcon.className = "fa-solid fa-sun";
      break;

    case "Clouds":
      weatherIcon.className = "fa-solid fa-cloud";
      break;

    case "Rain":
      weatherIcon.className = "fa-solid fa-cloud-rain";
      break;

    case "Drizzle":
      weatherIcon.className = "fa-solid fa-cloud-showers-heavy";
      break;

    case "Thunderstorm":
      weatherIcon.className = "fa-solid fa-bolt";
      break;

    case "Snow":
      weatherIcon.className = "fa-solid fa-snowflake";
      break;

    case "Mist":
    case "Fog":
      weatherIcon.className = "fa-solid fa-smog";
      break;

    default:
      weatherIcon.className = "fa-solid fa-cloud";
  }
}

getWeather("Bishkek");
