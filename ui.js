export async function fetchPlants() {
  try {
    const response = await fetch('./plants.json');
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erreur lors du chargement des plantes :', error);
    return [];
  }
}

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
                                <span>${plant.exposure}</span>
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


