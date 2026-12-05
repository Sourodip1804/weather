const apiKey = "1aa32cedd5a1f93b9ac52a90cf10aa23";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=berlin";

async function checkWeather(){
    const response = await fetch(apiUrl + `&appid=${apiKey}`);
    var data = await response.json();
    console.log(data);
    
}
// checkWeather();
