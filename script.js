const searchForm = document.getElementById('search');
const locationInput = document.getElementById('location');
const title = document.getElementById('title');
const description = document.getElementById('description');

searchForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const location = locationInput.value;
    
    // Separar cidade e país
    const [city, country] = location.split(',').map(item => item.trim());
    
    if (!city || !country) {
        alert('Por favor, digite a cidade e o país no formato: Cidade, País');
        return;
    }

    fetchWeather(city, country);
});

async function fetchWeather(city, country) {
    try {
        // Simular dados meteorológicos
        const temp = Math.floor(Math.random() * 35) + 5; // Temperatura entre 5°C e 40°C
        const weatherConditions = [
            { condition: 'sunny', chance: 0.6, icon: 'fa-sun', text: 'Ensolarado' },
            { condition: 'cloudy', chance: 0.2, icon: 'fa-cloud', text: 'Nublado' },
            { condition: 'rainy', chance: 0.15, icon: 'fa-cloud-rain', text: 'Chuvoso' },
            { condition: 'storm', chance: 0.04, icon: 'fa-cloud-bolt', text: 'Tempestade' },
            { condition: 'snow', chance: 0.01, icon: 'fa-snowflake', text: 'Nevando' }
        ];

        // Determinar o clima com base na temperatura
        let weather;
        const random = Math.random();
        
        if (temp < 0) {
            weather = weatherConditions.find(w => w.condition === 'snow');
        } else if (temp > 30) {
            weather = weatherConditions.find(w => w.condition === 'sunny');
        } else {
            let cumulativeChance = 0;
            weather = weatherConditions.find(w => {
                cumulativeChance += w.chance;
                return random <= cumulativeChance;
            });
        }

        // Atualizar a interface
        title.textContent = `${city}, ${country}`;
        
        // Atualizar o ícone e descrição do clima
        const weatherIcon = document.getElementById('weather-icon');
        const weatherDescription = document.getElementById('weather-description');
        
        // Remover classes anteriores e adicionar nova classe
        weatherIcon.className = 'weather-icon';
        weatherIcon.classList.add(`weather-${weather.condition}`);
        
        // Atualizar ícone
        weatherIcon.innerHTML = `<i class="fas ${weather.icon}"></i>`;
        
        // Atualizar descrição do clima
        weatherDescription.textContent = weather.text;
        
        // Adicionar informação sobre probabilidade de chuva
        let weatherInfo = '';
        if (weather.condition === 'rainy' || weather.condition === 'storm') {
            const rainChance = Math.floor(Math.random() * 40) + 60; // 60-100%
            weatherInfo = `Probabilidade de chuva: ${rainChance}%`;
        } else if (weather.condition === 'cloudy') {
            const rainChance = Math.floor(Math.random() * 30) + 20; // 20-50%
            weatherInfo = `Probabilidade de chuva: ${rainChance}%`;
        } else {
            weatherInfo = 'Sem previsão de chuva';
        }

        // Atualizar temperatura e descrição
        updateTemperature(temp, weatherInfo);
        
    } catch (error) {
        console.error('Erro ao buscar clima:', error);
        description.textContent = 'Erro ao buscar informações do clima. Tente novamente.';
    }
}

let currentTempCelsius = null;

function updateTemperature(tempCelsius) {
    currentTempCelsius = tempCelsius;
    const tempDisplay = document.getElementById('temp-value');
    const unitDisplay = document.querySelector('.unit');
    const container = document.getElementById('container');
    
    // Atualizar o display da temperatura
    if (document.getElementById('celsius').checked) {
        tempDisplay.textContent = tempCelsius.toFixed(2);
        unitDisplay.textContent = '°C';
    } else {
        const tempFahrenheit = (tempCelsius * 9/5) + 32;
        tempDisplay.textContent = tempFahrenheit.toFixed(2);
        unitDisplay.textContent = '°F';
    }

    // Remover todas as classes de temperatura anteriores
    container.classList.remove('temp-cold', 'temp-cool', 'temp-mild', 'temp-warm', 'temp-hot');

    // Adicionar a classe apropriada baseada na temperatura
    if (tempCelsius < 0) {
        container.classList.add('temp-cold');
        description.textContent = 'Temperatura Congelante! ❄️❄️';
    } else if (tempCelsius >= 0 && tempCelsius < 10) {
        container.classList.add('temp-cool');
        description.textContent = 'Temperatura Fria �️';
    } else if (tempCelsius >= 10 && tempCelsius < 20) {
        container.classList.add('temp-mild');
        description.textContent = 'Temperatura Agradável 🌤️';
    } else if (tempCelsius >= 20 && tempCelsius < 30) {
        container.classList.add('temp-warm');
        description.textContent = 'Temperatura Quente ☀️';
    } else {
        container.classList.add('temp-hot');
        description.textContent = 'Temperatura Muito Quente! 🔥';
    }
}

// Função de conversão de temperatura
function convertTemperature() {
    if (currentTempCelsius === null) return;
    
    const tempDisplay = document.getElementById('temp-value');
    const unitDisplay = document.querySelector('.unit');
    const celsiusInput = document.getElementById('celsius');
    
    if (celsiusInput.checked) {
        tempDisplay.textContent = currentTempCelsius.toFixed(2);
        unitDisplay.textContent = '°C';
    } else {
        const tempFahrenheit = (currentTempCelsius * 9/5) + 32;
        tempDisplay.textContent = tempFahrenheit.toFixed(2);
        unitDisplay.textContent = '°F';
    }
}

// Atualizar o estado da temperatura quando mudar a unidade
const celsiusInput = document.getElementById('celsius');
const fahrenheitInput = document.getElementById('fahrenheit');

celsiusInput.addEventListener('change', convertTemperature);
fahrenheitInput.addEventListener('change', convertTemperature);

