const apiKey = "1aa32cedd5a1f93b9ac52a90cf10aa23";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// for having the search functionality
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const WeatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    var data = await response.json();
    // console.log(data);
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
      Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    if (data.weather[0].main == "Clouds") {
      // here src meaning is the source of the image that we want to display when the weather is cloudy. So, we are setting the source of the weather icon to the image of clouds.
      WeatherIcon.src = "images/clouds.png";
    } else if (data.weather[0].main == "Clear") {
      WeatherIcon.src = "images/clear.png";
    } else if (data.weather[0].main == "Rain") {
      WeatherIcon.src = "images/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
      WeatherIcon.src = "images/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      WeatherIcon.src = "images/mist.png";
    }
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});

// this is a simple weather app that uses the OpenWeatherMap API to fetch and display weather information for a specified city. The app includes a search functionality where users can input a city name, and upon clicking the search button, it retrieves the current weather data for that city. The app displays the city name, temperature, humidity, wind speed, and an appropriate weather icon based on the current weather conditions. If the city is not found, an error message is displayed.