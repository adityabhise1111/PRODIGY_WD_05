
let input = document.querySelector("#cityInput");
let searchBtn = document.querySelector("#searchBtn");


let apiKey = "1a5f6d2b11e086d5ba5cb986434b6ee3";
let apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=`;

async function getWeatherData(city){

    let weatherres = await fetch( apiUrl + city +  `&appid=${apiKey}`);
    let weatherData = await weatherres.json();
    // let data = weatherData.parse();
    console.log(weatherData);
    document.querySelector(".cityName").innerHTML = weatherData.name;
    document.querySelector(".temp").innerHTML = Math.round(weatherData.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = "Humidity: " + weatherData.main.humidity + "%";
    document.querySelector(".wind").innerHTML = "Wind: " + weatherData.wind.speed + "km/h";
}

searchBtn.addEventListener("click",function(){
    getWeatherData(input.value); 
})
