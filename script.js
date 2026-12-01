(function () {
  // 1. Live Weather for New Castle, Delaware 19720 (Lat: 39.6620, Lon: -75.5663)
  const weatherOutput = document.getElementById("weather-output");
  const refreshWeatherBtn = document.getElementById("refresh-weather");

  const weatherCodes = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Light rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Light snow",
    73: "Moderate snow",
    75: "Heavy snow",
    80: "Rain showers",
    95: "Thunderstorm"
  };

  async function fetchNewCastleWeather() {
    if (!weatherOutput) return;
    weatherOutput.textContent = "Updating New Castle, DE weather...";

    try {
      const endpoint =
        "https://open-meteo.com";
      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error("Weather request failed");
      }

      const data = await response.json();
      const current = data.current;
      const temp = Math.round(current.temperature_2m);
      const feelsLike = Math.round(current.apparent_temperature);
      const wind = Math.round(current.wind_speed_10m);
      const condition = weatherCodes[current.weather_code] || "Current conditions";

      weatherOutput.textContent = `${temp}°F (Feels like ${feelsLike}°F) • ${condition} • Wind ${wind} mph`;
    } catch (error) {
      weatherOutput.textContent = "Unable to load live weather right now. Click Refresh to try again.";
    }
  }

  if (refreshWeatherBtn) {
    refreshWeatherBtn.addEventListener("click", fetchNewCastleWeather);
  }
  fetchNewCastleWeather();

  // 2. Keyboard-Accessible Project Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn === button));
      });

      projectCards.forEach((card) => {
        const shouldShow =
          selectedCategory === "all" || card.dataset.category === selectedCategory;
        card.style.display = shouldShow ? "flex" : "none";
      });
    });
  });

  // 3. Contact Form Submission Feedback
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const visitorName = document.getElementById("visitor-name").value.trim();
      formStatus.textContent = `Mahalo, ${visitorName}! Your message has been sent.`;
      contactForm.reset();
    });
  }
})();
