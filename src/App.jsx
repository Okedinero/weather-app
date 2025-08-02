import { useEffect, useState } from "react";
import "./App.css";
const api = {
  key: "43c14ff904b865783cbc753bafbbc811", // Obviously wouldn't be sharing this in a real app, but for the sake of this, it's okay. 😅
  base: "https://api.openweathermap.org/data/2.5/",
};
function App() {
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState({});
  const [fade, setFade] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetch(
          `${api.base}weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${api.key}`
        )
          .then((res) => res.json())
          .then((result) => {
            setWeather(result);
            setFade("");
            setTimeout(() => setFade("fade-in"), 10);
          });
      },
      (err) => {
        console.error(err);
        fetch(`${api.base}weather?q=Lagos&units=metric&appid=${api.key}`)
          .then((res) => res.json())
          .then((result) => {
            setWeather(result);
            setFade("");
            setTimeout(() => setFade("fade-in"), 10);
          });
      }
    );
  }, []);

  // Had to comment this default location out cos I wanted to see how the geolocation API works and yeah, it was worth it.

  // useEffect(() => {
  //   fetch(`${api.base}weather?q=Lagos&units=metric&appid=${api.key}`)
  //     .then((res) => res.json())
  //     .then((result) => {
  //       setWeather(result);
  //       setFade("");
  //       setTimeout(() => setFade("fade-in"), 10);
  //     });
  // }, []);

  const search = (evt) => {
    if (evt.key === "Enter") {
      fetch(`${api.base}weather?q=${query}&units=metric&appid=${api.key}`)
        .then((res) => res.json())
        .then((result) => {
          if (result.cod !== 200) {
            setError("City not found");
            setWeather({});
          } else {
            setWeather(result);
            setError("");
          }
          setQuery("");
          setFade("");
          setTimeout(() => setFade("fade-in"), 10);
          console.log(result);
        });
    }
  };

  const getWeatherIcon = (main) => {
    switch (main) {
      case "Clear":
        return "☀️";
      case "Clouds":
        return "☁️";
      case "Rain":
        return "🌧️";
      case "Drizzle":
        return "🌦️";
      case "Thunderstorm":
        return "⛈️";
      case "Snow":
        return "❄️";
      case "Mist":
      case "Haze":
      case "Fog":
      case "Smoke":
      case "Dust":
        return "🌫️";
      default:
        return "🌈";
    }
  };

  const dateBuilder = (d) => {
    let months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    let days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    let day = days[d.getDay()];
    let date = d.getDate();
    let month = months[d.getMonth()];
    let year = d.getFullYear();
    return `${day}, ${date} ${month} ${year}`;
  };

  return (
    <div
      className={
        typeof weather.main != "undefined"
          ? weather.main.temp > 16
            ? "app warm"
            : "app"
          : "app"
      }
    >
      <main>
        <div className="search-box">
          <input
            type="text"
            className="search-bar"
            placeholder="Search..."
            onChange={(e) => setQuery(e.target.value)}
            value={query}
            onKeyPress={search}
          />
        </div>

        {error && <div className="error">{error}</div>}

        {typeof weather.main !== "undefined" ? (
          <div>
            <div className={`location-box ${fade}`}>
              <div className="location">
                {weather.name}, {weather.sys.country}
              </div>

              <div className="date">{dateBuilder(new Date())}</div>
            </div>
            {typeof weather.main !== "undefined" && (
              <div className="weather-box">
                <div className={`temp ${fade}`}>
                  {Math.round(weather.main.temp)}°C
                </div>
                <div className={`weather ${fade}`}>
                  {getWeatherIcon(weather.weather[0].main)}{" "}
                  {weather.weather[0].main}
                </div>
              </div>
            )}
          </div>
        ) : (
          ""
        )}
      </main>
    </div>
  );
}

export default App;
