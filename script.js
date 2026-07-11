// CONFIGURACIÓN INICIAL
const API_KEY = 'b4fa70dd193f33b67506e13b87401002'; // Coloca aquí tu clave generada en openweathermap.org
const LAT = '31.783'; // Latitud exacta de 4171 N Mesa
const LON = '-106.502'; // Longitud exacta de 4171 N Mesa

// Escuchar cuando el navegador termine de cargar la interfaz
window.addEventListener('load', () => {
    fetchLiveWeather();
});

// FUNCIÓN PRINCIPAL DE LLAMADA ASÍNCRONA
async function fetchLiveWeather() {
    try {
        // Consultamos el endpoint "forecast" que contiene las predicciones agrupadas cada 3 horas
        const response = await fetch(`https://openweathermap.org{LAT}&lon=${LON}&units=imperial&lang=es&appid=${API_KEY}`);
        
        if (!response.ok) {
            throw new Error(`Error en el servidor: ${response.status}`);
        }

        const data = await response.json();
        
        // 1. PROCESAR DATOS DE HOY
        // Tomamos el primer objeto del arreglo (el tiempo más cercano/actual)
        const todayData = data.list[0];
        const todayTemp = Math.round(todayData.main.temp);
        const todayDesc = todayData.weather[0].description;
        const todayMin = Math.round(todayData.main.temp_min);
        const todayHum = todayData.main.humidity;
        const todayIconCode = todayData.weather[0].icon;

        // Inyectar datos de hoy al HTML
        document.getElementById('today-temp').innerHTML = `${todayTemp}<span class="unit">°F</span>`;
        document.getElementById('today-desc').innerText = `${getCustomEmoji(todayIconCode)} ${todayDesc}`;
        document.getElementById('today-min').innerText = todayMin;
        document.getElementById('today-hum').innerText = todayHum;


        // 2. PROCESAR DATOS DE MAÑANA
        // Como los bloques vienen cada 3 horas, el bloque número 8 equivale aproximadamente a 24 horas adelante (Mañana)
        const tomorrowData = data.list[8]; 
        const tomorrowTemp = Math.round(tomorrowData.main.temp);
        const tomorrowDesc = tomorrowData.weather[0].description;
        const tomorrowMin = Math.round(tomorrowData.main.temp_min);
        const tomorrowIconCode = tomorrowData.weather[0].icon;

        // Inyectar datos de mañana al HTML
        document.getElementById('tomorrow-temp').innerHTML = `${tomorrowTemp}<span class="unit">°F</span>`;
        document.getElementById('tomorrow-desc').innerText = `${getCustomEmoji(tomorrowIconCode)} ${tomorrowDesc}`;
        document.getElementById('tomorrow-min').innerText = tomorrowMin;

    } catch (error) {
        console.error("Error cargando los datos de El Paso:", error);
        // En caso de error, mostramos avisos amigables en pantalla
        document.getElementById('today-desc').innerText = "❌ Error de conexión";
        document.getElementById('tomorrow-desc').innerText = "❌ Error de conexión";
    }
}

// FUNCIÓN AUXILIAR PARA CORRESPONDENCIA DE EMOJIS SEGÚN EL ICONO DE LA API
function getCustomEmoji(iconCode) {
    // Convierte los códigos de icono estándar de OpenWeather a prefijos lógicos visuales
    switch(iconCode) {
        case '01d': return '☀️'; // Soleado día
        case '01n': return '🌙'; // Despejado noche
        case '02d': case '02n': return '⛅'; // Casi despejado
        case '03d': case '03n': return '☁️'; // Nublado disperso
        case '04d': case '04n': return '☁️'; // Nublado cubierto
        case '09d': case '09n': return '🌧️'; // Llovizna
        case '10d': case '10n': return '🌦️'; // Lluvia fuerte
        case '11d': case '11n': return '⛈️'; // Tormenta eléctrica
        case '13d': case '13n': return '❄️'; // Nieve
        case '50d': case '50n': return '🌫️'; // Niebla
        default: return '🌡️';
    }
}
