let apiurl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
let apiKey = "7ac074f2d0e54810df00aab487e92589";
let temp = document.getElementById("temp");
let city = document.getElementById("city");
let humidity = document.getElementById("dh");
let wind = document.getElementById("dw");
let search = document.querySelector(".search input");
let btn = document.getElementById("btn");
let image = document.querySelector(".weatherStatus img");
let weatherStatus = document.querySelector(".weatherStatus");
let card = document.querySelector(".card");
let invalid = document.getElementById("invalid");

async function cheakweather(cityy) {
  let response = await fetch(apiurl + cityy + `&appid=${apiKey}`);
  let data = await response.json();
  if (data.cod == "404") {
    invalid.style = "display:block";
  }
  temp.innerHTML = Math.round(data.main.temp) + "°C";
  city.innerHTML = data.name;
  humidity.innerHTML = data.main.humidity + "%";
  wind.innerHTML = data.wind.speed + "km/h";
  invalid.style = "display:none";
  if (data.weather[0].main == "Clouds") {
    image.src = "cloud.svg";
  } else if (data.weather[0].main == "Rain") {
    image.src = "rain.svg";
  } else if (data.weather[0].main == "Snow") {
    image.src = "snow.svg";
  } else if (data.weather[0].main == "Clear") {
    image.src = "day.svg";
  }
  card.style = "height:550px;transition:height 0.3s";
  weatherStatus.style = "display:block";
}

cheakweather(search.value);
btn.addEventListener("click", () => {
  cheakweather(search.value);
});
