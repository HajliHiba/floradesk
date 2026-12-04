const DEFAULT_PLANT_IMAGE = 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400';

export function renderPlants(plants) {
  const grid = document.getElementById('plants-grid');
  const emptyState = document.getElementById('empty-state');

  if (plants.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');  
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = plants
    .map((plant) => {
      const isCritical = plant.quantity <= 5;
      const imageUrl = plant.image || DEFAULT_PLANT_IMAGE;

      return `
        <article class="bg-white rounded-xl shadow-sm border ${isCritical ? 'border-red-300' : 'border-slate-200'} overflow-hidden flex flex-col justify-between transition hover:shadow-md">
          <div>
            <div class="relative h-44 bg-slate-100">
              <img src="${imageUrl}" alt="${plant.name}" class="w-full h-full object-cover" />
              <span class="absolute top-3 left-3 bg-emerald-800/90 text-white text-xs font-medium px-2.5 py-1 rounded-full">
                ${plant.category}
              </span>
              ${
                isCritical
                  ? `<span class="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
                      Stock critique
                    </span>`
                  : ''
              }
            </div>

            <div class="p-4 space-y-2">
              <div>
                <h3 class="text-lg font-bold text-slate-900">${plant.name}</h3>
                <p class="text-xs italic text-slate-500">${plant.scientificName}</p>
              </div>

              <div class="flex items-center justify-between text-sm text-slate-600 pt-2 border-t border-slate-100">
                <span>${plant.exposition} • ${plant.watering || 'Modéré'}</span>
                <span class="font-bold text-emerald-700 text-base">${plant.price} DH</span>
              </div>

              <p class="text-sm font-medium ${isCritical ? 'text-red-600' : 'text-slate-700'}">
                En stock : <span class="font-bold">${plant.quantity}</span> unité(s)
              </p>
            </div>
          </div>

          <div class="px-4 py-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" data-id="${plant.id}" class="btn-edit text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800 hover:bg-amber-200 transition cursor-pointer">
              Modifier
            </button>
            <button type="button" data-id="${plant.id}" class="btn-delete text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition cursor-pointer">
              Supprimer
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

export function renderKPIs(plants) {
  const totalReferences = plants.filter((plant) => plant.quantity > 0).length;
  const totalUnits = plants.reduce((sum, plant) => sum + plant.quantity, 0);
  const totalValue = plants.reduce((sum, plant) => sum + plant.price * plant.quantity, 0);

  document.getElementById('kpi-references').textContent = totalReferences;
  document.getElementById('kpi-units').textContent = totalUnits;
  document.getElementById('kpi-value').textContent = `${totalValue.toLocaleString('fr-FR')} DH`;
}

export function renderWeather(weather) {
  const cityEl = document.getElementById('weather-city');
  const tempEl = document.getElementById('weather-temp');
  const detailsEl = document.getElementById('weather-details');
  const adviceEl = document.getElementById('weather-advice');

  cityEl.textContent = weather.region ? `${weather.ville} (${weather.region})` : weather.ville;
  tempEl.textContent = `${weather.temperature} °C`;
  detailsEl.textContent = `Vent : ${weather.vent} km/h | Précipitations : ${weather.precipitation} mm | Humidité : ${weather.humidite}%`;

  let advice = "Conditions normales : arrosage modéré selon les besoins de chaque plante.";
  if (weather.precipitation > 0) {
    advice = "Pluie en cours : suspendez l'arrosage extérieur aujourd'hui.";
  } else if (weather.temperature >= 30) {
    advice = "Forte chaleur : arrosez abondamment tôt le matin ou en soirée.";
  } else if (weather.vent >= 35) {
    advice = "Vent fort : surveillez le dessèchement rapide des pots exposés.";
  }

  adviceEl.textContent = advice;
}