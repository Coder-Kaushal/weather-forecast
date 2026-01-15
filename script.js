
let temp_data = document.querySelector(".temp_data");
let temp_city = document.querySelector(".temp_city");
let btn = document.querySelector(".search");
let day_temp = document.querySelectorAll(".day_temp");
let loader = document.querySelector("p");
const city = document.querySelector("#input");
const API_KEY = "9b04fcd5a14da228fdb028b1a12028c2";


const getWeather = async () => {
  const cityName = city.value.trim();

  if(!cityName){
    alert("Please enter any city name");
    return;
  }
  
  loader.style.display = "block";
const forecast_url = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`;
  let response2 = await fetch(forecast_url); 
  let data2 = await response2.json();

  if(data2.cod != 200){
    temp_city.innerText = "---";
    temp_data.innerHTML = "<h6>City not found</h6>";

    document.querySelector(".tl").classList.remove("sun");
    document.querySelector(".tl").classList.remove("moon");

    document.querySelector("#info1").innerText = "Humidity : ---";
    document.querySelector("#info2").innerText = "Wind : ---";
    document.querySelector("#info3").innerText = "Feels Like : ---";
    document.querySelector("#info4").innerText = "Pressure : ---";
    document.querySelector("#info5").innerText = "Description : ---";

    for(let i=0; i<5; i++){
      day_temp[i].innerText = "Day ℃";
    }
    loader.style.display = "none";
    city.value ="";
    return;
  }

  await new Promise(resolve => setTimeout(resolve, 700));


  const city_name = data2.city.name;
  const city_cont = data2.city.country;
  const sr = data2.city.sunrise;
  const st = data2.city.sunset;
  const ct = data2.list[0].dt;
  const date = data2.list[0].dt_txt.split(" ")[0];
  const time = data2.list[0].dt_txt.split(" ")[1];
  const temp = data2.list[0].main.temp
  const humi = data2.list[0].main.humidity;
  const wind = data2.list[0].wind.speed;
  const feel = data2.list[0].main.feels_like;
  const pre = data2.list[0].main.pressure;
  const desc = data2.list[0].weather[0].description;

  background(ct,sr,st,data2);
  nextForecast(data2);
  extrainfo(humi,wind,feel,pre,desc,data2);

  temp_city.innerHTML = `${city_name}, ${city_cont},<h6> ${date}, ${time}</h6>`; 
  temp_data.innerText = `${temp} ℃`;    

  loader.style.display = "none";
  city.value ="";
}


const background = (ct,sr,st,data2) =>{
  if(ct >= sr && ct < st){
    document.body.classList.remove("night");
    document.body.classList.add("day");
    document.querySelector(".tl").classList.add("sun");
    document.querySelector(".tl").classList.remove("moon");
  }
  else{
    document.body.classList.remove("day");
    document.body.classList.add("night");
    document.querySelector(".tl").classList.add("moon");
    document.querySelector(".tl").classList.remove("sun");
    document.querySelector("#drop").style.color = "white";
  }
}


const extrainfo = (humi,wind,feel,pre,desc,data2) => {
  document.querySelector("#info1").innerText = `Humidity : ${humi} %`;
  document.querySelector("#info2").innerText = `Wind Speed : ${wind} m/s`;
  document.querySelector("#info3").innerText = `Feel Like : ${feel} ℃`;
  document.querySelector("#info4").innerText = `Pressure : ${pre} hPa`;
  document.querySelector("#info5").innerText = `Description : ${desc}`;
}


const nextForecast = (data2) => {
  const days = [];
  const temps = [];
  for(let i=0; i<=32; i+=8){
    const day = new Date(data2.list[i].dt*1000).toLocaleDateString("en-IN", { weekday: "short" });
    const tmpn = data2.list[i].main.temp;
    days.push(day);
    temps.push(tmpn);
  }
  for(let i=0; i<5; i++){
    day_temp[i].innerHTML = `<div>${days[i]}</div><div>${temps[i]}℃</div>`;
  }
}


city.addEventListener("keydown", (e) =>{
  if(e.key === "Enter"){
    btn.click();
  }
} );
btn.addEventListener("click", getWeather);


