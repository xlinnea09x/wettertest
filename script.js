document.addEventListener("DOMContentLoaded", () => {
  const weatherContainer = document.getElementById("weather");
  const locationsDiv = document.getElementById("locations");
  const favoritesDiv = document.getElementById("favorites");

  const cityWeather = {
    "Mettersdorf am Saßbach": [
      { day: "Mo", temp: 1, desc: "bewölkt, leichter Schnee", rain: 20, wind: 15, humidity: 85 },
      { day: "Di", temp: 1, desc: "leichter Schneefall", rain: 30, wind: 18, humidity: 87 },
      { day: "Mi", temp: 2, desc: "bewölkt, Schneeregen möglich", rain: 40, wind: 12, humidity: 80 },
      { day: "Do", temp: 0, desc: "bedeckt, Schneeschauer", rain: 50, wind: 10, humidity: 83 },
      { day: "Fr", temp: 3, desc: "wechselnd Schneeschauer", rain: 35, wind: 14, humidity: 78 },
      { day: "Sa", temp: 2, desc: "dichte Wolkendecke, Schneeflocken", rain: 25, wind: 11, humidity: 80 },
      { day: "So", temp: 3, desc: "Schneeschauer möglich", rain: 30, wind: 13, humidity: 82 },
    ],
    "Graz": [
      { day: "Mo", temp: 3, desc: "sonnig", rain: 5, wind: 8, humidity: 50 },
      { day: "Di", temp: 4, desc: "leicht bewölkt", rain: 10, wind: 10, humidity: 52 },
      { day: "Mi", temp: 2, desc: "Regen", rain: 60, wind: 14, humidity: 70 },
      { day: "Do", temp: 5, desc: "sonnig", rain: 0, wind: 6, humidity: 40 },
      { day: "Fr", temp: 6, desc: "sonnig", rain: 0, wind: 5, humidity: 35 },
      { day: "Sa", temp: 4, desc: "bewölkt", rain: 20, wind: 9, humidity: 48 },
      { day: "So", temp: 3, desc: "Regen", rain: 50, wind: 14, humidity: 65 },
    ],
    "Wien": [
      { day: "Mo", temp: 0, desc: "leichter Schnee", rain: 25, wind: 12, humidity: 80 },
      { day: "Di", temp: 1, desc: "bewölkt", rain: 20, wind: 10, humidity: 78 },
      { day: "Mi", temp: 2, desc: "Schneeregen", rain: 30, wind: 15, humidity: 82 },
      { day: "Do", temp: 0, desc: "bedeckt", rain: 10, wind: 8, humidity: 75 },
      { day: "Fr", temp: -1, desc: "Schneeschauer", rain: 40, wind: 14, humidity: 85 },
      { day: "Sa", temp: 1, desc: "teilweise sonnig", rain: 5, wind: 9, humidity: 70 },
      { day: "So", temp: 2, desc: "bewölkt, Schnee möglich", rain: 25, wind: 11, humidity: 78 },
    ],
  };

  const locations = Object.keys(cityWeather);
  let currentLocation = locations[0];
  let favorites = [currentLocation];

  // Standortbuttons
  locations.forEach((loc, index) => {
    const btn = document.createElement("button");
    btn.textContent = loc;
    btn.className = loc === currentLocation ? "active" : "";
    locationsDiv.appendChild(btn);

    setTimeout(() => btn.classList.add("show"), 100 * index);

    btn.onclick = () => {
      currentLocation = loc;
      document.querySelectorAll("#locations button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      // Alte Karten „rausfliegen“ lassen
      const oldCards = document.querySelectorAll(".card");
      oldCards.forEach((card, i) => {
        card.classList.add("exit");
        setTimeout(() => card.remove(), 300 + i * 50);
      });

      // Neue Karten nach kurzer Verzögerung rendern
      setTimeout(() => renderWeather(), 350);
    };
  });

  // Favoriten
  function renderFavorites() {
    favoritesDiv.innerHTML = "<strong>⭐ Favoriten:</strong> ";
    favorites.forEach((fav, index) => {
      const btn = document.createElement("button");
      btn.textContent = fav;
      favoritesDiv.appendChild(btn);
      setTimeout(() => btn.classList.add("show"), 100 * index);
      btn.onclick = () => {
        currentLocation = fav;
        renderWeather();
      };
    });

    const addBtn = document.createElement("button");
    addBtn.textContent = "Zu Favoriten hinzufügen";
    favoritesDiv.appendChild(addBtn);
    setTimeout(() => addBtn.classList.add("show"), 100 * favorites.length);
    addBtn.onclick = () => {
      if (!favorites.includes(currentLocation)) favorites.push(currentLocation);
      renderFavorites();
    };
  }
  renderFavorites();

  // Wetter rendern mit sanftem Einfliegen
  function renderWeather() {
    const data = cityWeather[currentLocation];
    data.forEach((day, index) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <strong>${day.day}</strong>
        <h2>🌡 ${day.temp}°C</h2>
        <p>${day.desc}</p>
        <div class="weather-icons">
          <span>🌨 ${day.rain}%</span>
          <span>🌬 ${day.wind} km/h</span>
          <span>💧 ${day.humidity}%</span>
        </div>
      `;
      weatherContainer.appendChild(card);
      setTimeout(() => card.classList.add("show"), 100 * index);
    });
  }

  renderWeather();
});



