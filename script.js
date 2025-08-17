let loadingText;
const weather_container = document.getElementById("weather_container");

const fetchWeather = (event) => {
  event.preventDefault();
  loadingText = true;
  const City = document.getElementsByName("City")[0].value.trim();
  console.log("City:", City);

  if (loadingText) {
    weather_container.innerText = "Loading....";
  }

  fetchWeatherFromApi(City);
};

async function fetchWeatherFromApi(City) {
  const url = `https://open-weather13.p.rapidapi.com/city?city=${City}&lang=EN`;

  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "07ff221127msh30c68fe2a091354p1eb26cjsnb0607e319c4a", 
      "x-rapidapi-host": "open-weather13.p.rapidapi.com",
    },
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error("Failed to fetch details");
    }

    const result = await response.json();
    console.log("API Result:", result);
    renderData(result);
  } catch (error) {
    console.error(error);
    weather_container.innerHTML = `
      <p style="color: red;"> Error fetching weather: ${error.message}</p>
    `;
  } finally {
    loadingText = false;
  }
}

function renderData(data) {
  weather_container.innerHTML = `
    <h3>🌆 Weather for ${data.name}</h3>
    <p><strong>🌡 Temperature:</strong> ${data.main.temp} °C</p>
    <p><strong>💧 Humidity:</strong> ${data.main.humidity}%</p>
    <p><strong>🌥 Condition:</strong> ${data.weather[0].description}</p>
    <img src="http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" 
         alt="${data.weather[0].description}">
  `;
}
