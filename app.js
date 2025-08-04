let btn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


let blankInput = document.querySelector("#search");
blankInput.addEventListener("input", () => {
    if (blankInput.value == "") {
        document.querySelector(".weather").style.display = "none";
        document.querySelector(".error").style.display = "none";
    }
});


btn.addEventListener("click", async () => {
    let city = document.querySelector("input").value;
    let output = await getWeatherData(city);
    console.log(output);

    let cityName = document.querySelector(".city");
    cityName.innerText = output.name;

    let temp = document.querySelector(".temp");
    temp.innerText = Math.round(output.main.temp) + "°c";

    let humidity = document.querySelector(".humidity");
    humidity.innerText = output.main.humidity + "%";

    let wind = document.querySelector(".wind");
    wind.innerText = output.wind.speed + "km/h";

    if (output.weather[0].main == "Clouds") {
        weatherIcon.src = "images/clouds.png";
    }


    else if (output.weather[0].main == "Clear") {
        weatherIcon.src = "images/clear.png";
    }


    else if (output.weather[0].main == "Rain") {
        weatherIcon.src = "images/rain.png";
    }


    else if (output.weather[0].main == "Snow") {
        weatherIcon.src = "images/snow.png";
    }


    else if (output.weather[0].main == "Mist") {
        weatherIcon.src = "images/mist.png";
    }


    else if (output.weather[0].main == "Drizzle") {
        weatherIcon.src = "images/drizzle.png";
    }


    document.querySelector(".weather").style.display = "block";


});

let closeBtn = document.querySelector(".cross");
closeBtn.addEventListener("click", () => {
    document.querySelector("#search").value = "";
    document.querySelector(".weather").style.display = "none";
    document.querySelector(".error").style.display = "none";
});


const url = "https://api.openweathermap.org/data/2.5/weather?";
const appid = "9a607f5b6bfdff6ab6647f3d562e28dc";

async function getWeatherData(city) {
    try {
        let res = await axios.get(url + `q=${city}` + `&appid=${appid}` + `&units=metric`);
        return (res.data);
    } catch (e) {
        //console.log("error -", e);
        let error = document.querySelector(".error");
        error.style.display = "block";
    }
}