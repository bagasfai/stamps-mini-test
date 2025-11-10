import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config(); // load .env file

const API_KEY = process.env.API_KEY;
const CITY_ID = process.env.CITY_ID;
const URL = `https://api.openweathermap.org/data/2.5/forecast?id=${CITY_ID}&appid=${API_KEY}`;

async function getWeatherForecast() {
 try {
  const response = await fetch(URL);
  const data = await response.json();

  if (data.cod !== "200") {
   console.error("Error fetching weather:", data.message);
   return;
  }

  const forecastByDate = {};
  data.list.forEach((item) => {
   const date = item.dt_txt.split(" ")[0];
   if (!forecastByDate[date]) {
    forecastByDate[date] = item.main.temp;
   }
  });

  console.log(`Weather Forecast:`);
  Object.entries(forecastByDate)
   .slice(0, 5)
   .forEach(([date, tempK]) => {
    const tempC = (tempK - 273.15).toFixed(2);
    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString("en-GB", {
     weekday: "short",
     day: "2-digit",
     month: "short",
     year: "numeric",
    });
    console.log(`${formattedDate}: ${tempC}°C`);
   });
 } catch (err) {
  console.error("Error:", err);
 }
}

getWeatherForecast();
