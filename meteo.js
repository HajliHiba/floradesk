const URL_GEO = "https://geocoding-api.open-meteo.com/v1/search";
const URL_METEO = "https://api.open-meteo.com/v1/forecast";

const $ = (id) => document.getElementById(id);

async function lireJson(url, messageErreur) {
    const reponse = await fetch(url);
    if (!reponse.ok) {
        throw new Error(messageErreur);
    }
    return reponse.json();
}

async function trouverVille(nom) {
    const params = new URLSearchParams({ name: nom, count: 1, language: "fr" });
    const { results } = await lireJson(`${URL_GEO}?${params}`, "Erreur de connexion");

    if (!results?.length) {
        throw new Error("Ville introuvable");
    }
    return results[0];
}

async function chargerMeteo({ latitude, longitude }) {
    const params = new URLSearchParams({
        latitude,
        longitude,
        current: "temperature_2m,wind_speed_10m,precipitation",
        daily: "precipitation_probability_max",
        forecast_days: 1,
        timezone: "auto"
    });
    const data = await lireJson(`${URL_METEO}?${params}`, "Erreur de chargement de la météo");

    return {
        temperature: data.current.temperature_2m,
        vent: data.current.wind_speed_10m,
        precipitation: data.current.precipitation,
        probabilite: data.daily.precipitation_probability_max[0]
    };
}

async function chercherMeteo(nomVille) {
    const ville = await trouverVille(nomVille);
    const meteo = await chargerMeteo(ville);
    return { ville: ville.name, region: ville.admin1, ...meteo };
}

const REGLES_CONSEIL = [
    { test: (m) => m.temperature <= 2, texte: "Risque de gel : protéger les plantes fragiles." },
    { test: (m) => m.temperature >= 35, texte: "Forte chaleur : surveiller l’hydratation." },
    { test: (m) => m.vent >= 40, texte: "Vent fort : protéger les jeunes plants." },
    { test: (m) => m.precipitation > 0 || m.probabilite >= 60, texte: "Risque de pluie : réduire l’arrosage extérieur." }
];

function trouverConseil(meteo) {
    const regle = REGLES_CONSEIL.find((r) => r.test(meteo));
    return regle ? regle.texte : "Conditions normales : arrosage habituel.";
}

function afficherResultats({ ville, temperature, vent, precipitation, probabilite }) {
    $("weather-city").textContent = ville;
    $("weather-temp").textContent = `${temperature} °C`;
    $("weather-details").textContent = `Vent : ${vent} km/h | Précipitations : ${precipitation} mm (${probabilite}%)`;
}

function reinitialiserResultats() {
    $("weather-temp").textContent = "-- °C";
    $("weather-details").textContent = "Vent : -- km/h | Précipitations : -- mm";
    $("weather-advice").textContent = "Météo indisponible";
}

async function chargerEtAfficherMeteo(nomVille) {
    if (!nomVille) return;

    $("weather-loader").classList.remove("hidden");
    $("weather-error").classList.add("hidden");
    $("weather-content").classList.add("hidden");

    try {
        const meteo = await chercherMeteo(nomVille);
        afficherResultats(meteo);
        $("weather-advice").textContent = trouverConseil(meteo);
    } catch (erreur) {
        $("weather-error").textContent = erreur.message;
        $("weather-error").classList.remove("hidden");
        reinitialiserResultats();
    } finally {
        $("weather-loader").classList.add("hidden");
        $("weather-content").classList.remove("hidden");
    }
}

$("weather-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const villeSaisie = $("city-input").value.trim();
    const villeRapide = $("city-select").value;
    chargerEtAfficherMeteo(villeSaisie || villeRapide);
});

$("city-select").addEventListener("change", (event) => {
    $("city-input").value = "";
    chargerEtAfficherMeteo(event.target.value);
});

chargerEtAfficherMeteo($("city-select").value);