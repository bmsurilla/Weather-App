import axios from "axios";

function displayTemp(response) {
  let currentTemp = document.querySelector("#current-temp");
  let temperature = Math.round(response.data.temperature.current);
  currentTemp.innerHTML = temperature;
  let cityCurrent = document.querySelector("#city");
  cityCurrent.innerHTML = response.data.city;
}

function updateCity(event) {
  event.preventDefault();
  let cityInput = document.querySelector("#city-input");
  let newCity = cityInput.value;

  let apiKey = "bab44a6ef3at298bof0b63093865ccef";
  let units = "metric";
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${newCity}&key=${apiKey}&units=${units}`;
  axios.get(apiUrl).then(displayTemp);
}

function formatDate() {
  let today = new Date();
  let hour = today.getHours();

  if (hour < 10) {
    hour = `0${hour}`;
  }

  let minutes = today.getMinutes();

  if (minutes < 10) {
    minutes = `0${minutes}`;
  }

  let weekday = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let day = weekday[today.getDay()];

  let date = document.querySelector("#date");
  date.innerHTML = `${day} ${hour}:${minutes}`;
}

let cityForm = document.querySelector(".form");
cityForm.addEventListener("submit", updateCity);
cityForm.addEventListener("submit", formatDate);
formatDate();
