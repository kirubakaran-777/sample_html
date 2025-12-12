const API_KEY = "YOUR_KEY_HERE";
const bgVideo = document.getElementById("bgVideo");
const infoBox = document.getElementById("weather-info");
const analyticsBox = document.getElementById("analytics");
const historyList = document.getElementById("historyList");

async function searchWeather() {
    const city = document.getElementById("cityInput").value;
    if (!city) return;

    // Store search history locally
    updateHistory(city);

    const weatherAPI = 
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    const aqiAPI =
      `https://api.openweathermap.org/data/2.5/air_pollution?lat={lat}&lon={lon}&appid=${API_KEY}`;

    const res = await fetch(weatherAPI);
    const data = await res.json();

    const lat = data.coord.lat;
    const lon = data.coord.lon;

    // AQI fetch
    const aqiRes = await fetch(aqiAPI.replace("{lat}", lat).replace("{lon}", lon));
    const aqiData = await aqiRes.json();

    const condition = data.weather[0].main;
    changeBackground(condition);

    infoBox.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
        <h3>${condition}</h3>
        <p>Temp: ${data.main.temp}°C</p>
        <p>Min: ${data.main.temp_min}°C | Max: ${data.main.temp_max}°C</p>
    `;

    analyticsBox.innerHTML = `
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Pressure: ${data.main.pressure} hPa</p>
        <p>Wind: ${data.wind.speed} m/s</p>
        <p>AQI: ${aqiData.list[0].main.aqi}</p>
    `;
}

function changeBackground(weather) {
    const videos = {
        "Clear": "assets/videos/sunny.mp4",
        "Clouds": "assets/videos/cloudy.mp4",
        "Rain": "assets/videos/rain.mp4",
        "Snow": "assets/videos/snow.mp4",
        "Thunderstorm": "assets/videos/storm.mp4",
        "Default": "assets/videos/default.mp4"
    };
    bgVideo.src = videos[weather] || videos.Default;
}

function updateHistory(city) {
    let listItem = document.createElement("li");
    listItem.innerText = city;
    historyList.appendChild(listItem);

    localStorage.setItem("searchHistory", historyList.innerHTML);
}
