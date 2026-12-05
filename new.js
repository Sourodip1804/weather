const apiKey = "1aa32cedd5a1f93b9ac52a90cf10aa23";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// for having the search functionality
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const WeatherIcon = document.querySelector("weather-icon");

async function checkWeather(city){
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    var data = await response.json();
    console.log(data);
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    if(data.weather[0].main == "Clouds"){

    }
}

searchBtn.addEventListener("click",()=>{
    checkWeather(searchBox.value);
})
// checkWeather();
