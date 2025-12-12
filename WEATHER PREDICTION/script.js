// Function to fetch weather data using API
async function getWeatherData() {
    const city = document.getElementById("cityInput").value;
    const apiKey = "YOUR_API_KEY";  // Replace with your OpenWeatherMap Key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    // Extracting important data
    const temp = data.main.temp;
    const feelsLike = data.main.feels_like;
    const humidity = data.main.humidity;
    const wind = data.wind.speed;
    const visibility = data.visibility;
    const condition = data.weather[0].main;

    document.getElementById("weatherResult").innerHTML = `
        <h2>${data.name}</h2>
        <p>Temperature: ${temp}°C</p>
        <p>Feels Like: ${feelsLike}°C</p>
        <p>Humidity: ${humidity}%</p>
        <p>Wind Speed: ${wind} m/s</p>
        <p>Visibility: ${visibility} m</p>
        <h3>${condition}</h3>
    `;

    // Changing background image dynamically based on weather
    updateBackground(condition);
}

// Function to change background image
function updateBackground(weather) {
    let bgImg = "";

    if (weather == "Clear") {
        bgImg = "url('https://i.ibb.co/QjTb7jJ/clear.jpg')";
    } else if (weather == "Clouds") {
        bgImg = "url('https://i.ibb.co/4R53rGf/clouds.jpg')";
    } else if (weather == "Rain") {
        bgImg = "url('https://i.ibb.co/Ms9Bz5L/rain.jpg')";
    } else if (weather == "Thunderstorm") {
        bgImg = "url('https://i.ibb.co/NFLt9xx/storm.jpg')";
    } else if (weather == "Snow") {
        bgImg = "url('https://i.ibb.co/rxnG5Mh/snow.jpg')";
    } else {
        bgImg = "url('https://i.ibb.co/tZ2DmPn/default.jpg')";
    }

    document.body.style.backgroundImage = bgImg;
}
console("welcome")