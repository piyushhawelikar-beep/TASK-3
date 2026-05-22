const searchBtn =
document.getElementById("search-btn");

const cityInput =
document.getElementById("city-input");

const cityName =
document.getElementById("city-name");

const temperature =
document.getElementById("temperature");

const humidity =
document.getElementById("humidity");

const windSpeed =
document.getElementById("wind-speed");

const weatherCondition =
document.getElementById("weather-condition");

const errorMessage =
document.getElementById("error-message");


// FETCH WEATHER
async function getWeather(city){

    try{

        errorMessage.textContent = "";

        const response =
        await fetch(
            `https://wttr.in/${city}?format=j1`
        );

        if(!response.ok){

            throw new Error(
                "Weather data not found"
            );
        }

        const data =
        await response.json();

        // JSON Parsing
        cityName.textContent =
        city;

        temperature.textContent =
        `Temperature: ${data.current_condition[0].temp_C}°C`;

        humidity.textContent =
        `Humidity: ${data.current_condition[0].humidity}%`;

        windSpeed.textContent =
        `Wind Speed: ${data.current_condition[0].windspeedKmph} km/h`;

        weatherCondition.textContent =
        `Condition: ${data.current_condition[0].weatherDesc[0].value}`;

    }

    catch(error){

        errorMessage.textContent =
        error.message;
    }
}


// SEARCH BUTTON
searchBtn.addEventListener(
    "click",
    () => {

        const city =
        cityInput.value.trim();

        if(city !== ""){

            getWeather(city);
        }
    }
);