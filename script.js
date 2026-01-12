document.addEventListener('DOMContentLoaded', () => {
    const apiKey = '49cefa0c217b2b32f2b9d05858cf003e'; // Replace!
    const defaultCity = 'Monrovia';
    let chartInstance = null;
    let currentCity = '';
    let lastData = null;

    // Load preferences
    const savedCity = localStorage.getItem('weatherCity') || defaultCity;
    const savedView = localStorage.getItem('weatherView') || 'list';
    document.getElementById('city-input').value = savedCity;

    const cityInput = document.getElementById('city-input');
    const searchBtn = document.getElementById('search-btn');
    const loading = document.getElementById('loading');
    const errorDiv = document.getElementById('error');
    const currentWeather = document.getElementById('current-weather');
    const forecastList = document.getElementById('forecast-list');
    const forecastChart = document.getElementById('forecast-chart');
    const listBtn = document.getElementById('list-view-btn');
    const chartBtn = document.getElementById('chart-view-btn');

    function showView(view) {
        forecastList.style.display = view === 'list' ? 'grid' : 'none';
        forecastChart.style.display = view === 'chart' ? 'block' : 'none';
        listBtn.classList.toggle('active', view === 'list');
        chartBtn.classList.toggle('active', view === 'chart');
        localStorage.setItem('weatherView', view);
    }

    if (savedView === 'chart') showView('chart');
    else showView('list');

    // Debounce function
    function debounce(fn, delay) {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn(...args), delay);
        };
    }

    async function fetchAndDisplay(city) {
        if (city === currentCity) return; // Skip redundant calls
        currentCity = city;

        loading.style.display = 'block';
        errorDiv.style.display = 'none';
        currentWeather.style.display = 'none';
        forecastList.innerHTML = '';
        if (chartInstance) chartInstance.destroy();

        try {
            // Current
            const currentRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`);
            if (!currentRes.ok) {
                if (currentRes.status === 404) throw new Error('City not found – try checking spelling!');
                if (currentRes.status === 429) throw new Error('Rate limit reached – please wait a minute and try again.');
                throw new Error('API error: ' + currentRes.status);
            }
            const current = await currentRes.json();

            document.getElementById('city-name').textContent = `${current.name}, ${current.sys.country}`;
            document.getElementById('current-temp').textContent = `${Math.round(current.main.temp)}°C`;
            document.getElementById('description').textContent = current.weather[0].description;
            document.getElementById('humidity').textContent = current.main.humidity;
            document.getElementById('wind').textContent = current.wind.speed;

            currentWeather.style.display = 'block';
            lastData = current; // Save for fallback

            // Forecast
            const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`);
            if (!forecastRes.ok) throw new Error('Forecast unavailable');
            const forecast = await forecastRes.json();

            const labels = [];
            const temps = [];

            forecast.list.forEach(item => {
                const date = new Date(item.dt * 1000);
                labels.push(date.toLocaleString('en-US', { weekday: 'short', hour: 'numeric' }));
                temps.push(Math.round(item.main.temp));

                const itemEl = document.createElement('div');
                itemEl.className = 'forecast-item';
                itemEl.innerHTML = `
                    <strong>${date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</strong><br>
                    ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}<br>
                    ${Math.round(item.main.temp)}°C<br>
                    ${item.weather[0].description}
                `;
                forecastList.appendChild(itemEl);
            });

            const ctx = document.getElementById('tempChart').getContext('2d');
            chartInstance = new Chart(ctx, {
                type: 'line',
                data: { labels, datasets: [{ label: 'Temperature (°C)', data: temps, borderColor: '#e74c3c', backgroundColor: 'rgba(231,76,60,0.2)', tension: 0.3, fill: true }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: false } } }
            });

            showView(savedView);
            localStorage.setItem('weatherCity', city);
        } catch (err) {
            errorDiv.textContent = err.message || 'Something went wrong – check your connection or API key.';
            errorDiv.style.display = 'block';
            loading.style.display = 'none';

            // Fallback to last known data
            if (lastData && lastData.name.toLowerCase() === city.toLowerCase()) {
                // Could show last known here if wanted
            }
        } finally {
            loading.style.display = 'none';
        }
    }

    // Debounced search
    const debouncedFetch = debounce((city) => fetchAndDisplay(city), 500);

    searchBtn.addEventListener('click', () => debouncedFetch(cityInput.value.trim() || defaultCity));
    cityInput.addEventListener('input', () => debouncedFetch(cityInput.value.trim() || defaultCity));
    cityInput.addEventListener('keypress', e => { if (e.key === 'Enter') debouncedFetch(cityInput.value.trim() || defaultCity); });

    // Initial load
    fetchAndDisplay(savedCity);
});