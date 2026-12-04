export async function fetchPlants() {
    try {
        const response = await fetch('./plants.json');
        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }
        const data = await response.json();
        return data.plants || [];
    } catch (error) {
        console.error('Erreur lors du chargement des plantes :', error);
        return [];
    }
}

export async function chercherMeteo(cityName) {
    const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=fr&format=json`
    );
    if (!geoResponse.ok) {
        throw new Error('Erreur réseau lors de la recherche de la ville.');
    }

    const geoData = await geoResponse.json();
    if (!geoData.results || geoData.results.length === 0) {
        throw new Error(`Ville "${cityName}" introuvable.`);
    }

    const ville = geoData.results[0];

    const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${ville.latitude}&longitude=${ville.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&timezone=auto`
    );
    if (!weatherResponse.ok) {
        throw new Error('Impossible de récupérer les données météo.');
    }

    const donnes = await weatherResponse.json();
    const current = donnes.current || {};

    return {
        ville: ville.name,
        region: ville.admin1 || '',
        temperature: donnes.current.temperature_2m,        
        humidite: donnes.current.relative_humidity_2m,
        precipitation: donnes.current.precipitation,
        vent: donnes.current.wind_speed_10m
    };
}