import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [weatherList, setWeatherList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState(null); 
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const apiKey = "2b1672b0f6e83bc616622e190e711f3d";

  const jpCities = [
    { name: "Tokyo", img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=600" },
    { name: "Osaka", img: "https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=600" },
    { name: "Kyoto", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600" },
    { name: "Sapporo", img: "https://images.unsplash.com/photo-1542931287-023b922fa89b?auto=format&fit=crop&w=600" },
    { name: "Yokohama", img: "https://images.pexels.com/photos/15406296/pexels-photo-15406296.jpeg?auto=compress&cs=tinysrgb&w=600" }
  ];

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    const fetchWeather = async () => {
      try {
        const promises = jpCities.map(city =>
          fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city.name},JP&units=metric&appid=${apiKey}`).then(res => res.json())
        );
        const results = await Promise.all(promises);
        const combined = results.map((data, index) => ({ ...data, image: jpCities[index].img }));
        setWeatherList(combined);
        setLoading(false);
      } catch (err) {
        setLoading(false);
      }
    };
    fetchWeather();
    return () => clearInterval(timer);
  }, []);

  if (loading) return <div className="loading">LOADING...</div>;

  return (
    <div className="container">
      <div className="background-3d">
        <video autoPlay muted loop playsInline className="bg-video">
          <source src={process.env.PUBLIC_URL + '/13471391_3840_2160_24fps.mp4'} type="video/mp4" />
        </video>
      </div>

      <div className="header-text">
        <span className="part1">天</span><span className="part2">気</span>
        <span className="part3"></span><span className="part4">が</span>
        <span style={{ marginLeft: "12px" }} className="part5">ど</span>
        <span className="part6">う</span><span className="part7">か</span><span className="part8">？</span>
      </div>

      <div className="live-clock">
        <div className="clock-time">{time}</div>
      </div>

      <div className="weather-grid">
        {weatherList.map((weather, index) => (
          <div 
            className="city-card" 
            key={index} 
            onClick={() => setSelectedCity(weather)} 
            style={{ backgroundImage: `url(${weather.image})` }}
          >
            <div className="overlay-content">
              <h1>{weather.name}</h1>
              <h2>{Math.round(weather.main?.temp || 0)}°C</h2>
            </div>
          </div>
        ))}
      </div>

      {selectedCity && (
        <div className="modal-overlay" onClick={() => setSelectedCity(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCity(null)}>×</button>
            <div className="modal-left" style={{ backgroundImage: `url(${selectedCity.image})` }}>
              <div className="modal-city-name">{selectedCity.name}</div>
            </div>
            <div className="modal-right">
              <h3>CURRENT WEATHER</h3>
              <div className="modal-temp">{Math.round(selectedCity.main.temp)}°C</div>
              <p className="modal-desc">{selectedCity.weather[0].main.toUpperCase()}</p>
              <div className="modal-details">
                <div className="detail-item"><span>Humidity</span><strong>{selectedCity.main.humidity}%</strong></div>
                <div className="detail-item"><span>Wind</span><strong>{selectedCity.wind.speed} m/s</strong></div>
                <div className="detail-item"><span>Feels like</span><strong>{Math.round(selectedCity.main.feels_like)}°C</strong></div>
                <div className="detail-item"><span>Pressure</span><strong>{selectedCity.main.pressure}</strong></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;