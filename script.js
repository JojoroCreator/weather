const apiKey = "b8057a31f5731a0a348edc7b691cbc27";
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');

async function checkWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=id`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error("Kota tidak ditemukan");
        }

        const data = await response.json();

        // Update UI dengan data dari API
        document.getElementById('cityName').innerText = data.name;
        document.getElementById('temp').innerText = `${Math.round(data.main.temp)}°C`;
        document.getElementById('desc').innerText = data.weather[0].description;
        document.getElementById('humidity').innerText = `${data.main.humidity}%`;
        document.getElementById('wind').innerText = `${data.wind.speed} km/h`;
        
        // Ganti Icon
        const iconCode = data.weather[0].icon;
        document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

    } catch (error) {
        alert(error.message);
    }
}

searchBtn.addEventListener('click', () => {
    if (cityInput.value !== "") {
        checkWeather(cityInput.value);
    }
});

// Fitur tambahan: Tekan Enter untuk cari
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkWeather(cityInput.value);
    }
});