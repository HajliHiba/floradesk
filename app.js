import { fetchPlants, chercherMeteo } from './api.js';
import { renderPlants, renderKPIs, renderWeather } from './ui.js';
import { validatePlant } from './validation.js';

let plants = [];

const modal = document.getElementById('plant-modal');
const form = document.getElementById('plant-form');
const modalTitle = document.getElementById('modal-title');
const btnOpenModal = document.getElementById('btn-open-modal');
const btnCloseModal = document.getElementById('btn-close-modal');
const btnCancelModal = document.getElementById('btn-cancel-modal');
const plantsGrid = document.getElementById('plants-grid');

const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const sortSelect = document.getElementById('sort-select');

const weatherForm = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');
const weatherLoader = document.getElementById('weather-loader');
const weatherError = document.getElementById('weather-error');
const weatherContent = document.getElementById('weather-content');

function getFilteredAndSortedPlants() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const sortBy = sortSelect.value;

  let result = plants.filter((plant) => {
    const matchesSearch =
      plant.name.toLowerCase().includes(query) ||
      (plant.scientificName && plant.scientificName.toLowerCase().includes(query));
    const matchesCategory = category === 'all' || plant.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sortBy === 'name-asc') result.sort((a, b) => a.name.localeCompare(b.name));
  if (sortBy === 'name-desc') result.sort((a, b) => b.name.localeCompare(a.name));
  if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
  if (sortBy === 'qty-asc') result.sort((a, b) => a.quantity - b.quantity);
  if (sortBy === 'qty-desc') result.sort((a, b) => b.quantity - a.quantity);

  return result;
}

function refreshApp() {
  renderPlants(getFilteredAndSortedPlants());
  renderKPIs(plants);
}

function openModal(plant = null) {
  form.reset();

  if (plant) {
    modalTitle.textContent = 'Modifier la plante';
    document.getElementById('plant-id').value = plant.id;
    document.getElementById('plant-name').value = plant.name;
    document.getElementById('plant-scientific').value = plant.scientificName || '';
    document.getElementById('plant-category').value = plant.category;
    document.getElementById('plant-exposure').value = plant.exposition;
    document.getElementById('plant-quantity').value = plant.quantity;
    document.getElementById('plant-price').value = plant.price;
    document.getElementById('plant-image').value = plant.image || '';
  } else {
    modalTitle.textContent = 'Ajouter une plante';
    document.getElementById('plant-id').value = '';
  }

  modal.classList.remove('hidden');
}

function closeModal() {
  modal.classList.add('hidden');
}

btnOpenModal.addEventListener('click', () => openModal());
btnCloseModal.addEventListener('click', closeModal);
btnCancelModal.addEventListener('click', closeModal);

searchInput.addEventListener('input', refreshApp);
categoryFilter.addEventListener('change', refreshApp);
sortSelect.addEventListener('change', refreshApp);

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const id = document.getElementById('plant-id').value;
  const name = document.getElementById('plant-name').value.trim();
  const scientificName = document.getElementById('plant-scientific').value.trim();
  const category = document.getElementById('plant-category').value;
  const exposition = document.getElementById('plant-exposure').value;
  const quantity = document.getElementById('plant-quantity').value.trim();
  const prix = document.getElementById('plant-price').value.trim();
  const image = document.getElementById('plant-image').value.trim();

  if (!validatePlant({ name, scientificName, category, exposition, quantity, prix, image })) {
    return;
  }

  const existingPlant = id ? plants.find((p) => p.id === id) : null;

  const plantObj = {
    id: id || 'plt-' + Date.now(),
    name,
    scientificName,
    category,
    exposition,
    watering: existingPlant?.watering || 'Modéré',
    quantity: Number(quantity),
    price: Number(prix),
    image: image || './img/dd.jpeg'
  };

  if (id) {
    const index = plants.findIndex((p) => p.id === id);
    if (index !== -1) plants[index] = plantObj;
  } else {
    plants.unshift(plantObj);
  }

  refreshApp();
  closeModal();
});

plantsGrid.addEventListener('click', (e) => {
  const editBtn = e.target.closest('.btn-edit');
  const deleteBtn = e.target.closest('.btn-delete');

  if (editBtn) {
    const plant = plants.find((p) => p.id === editBtn.dataset.id);
    if (plant) openModal(plant);
  }

  if (deleteBtn) {
    plants = plants.filter((p) => p.id !== deleteBtn.dataset.id);
    refreshApp();
  }
});


async function loadWeather(cityName) {
  weatherLoader.classList.remove('hidden');
  weatherError.classList.add('hidden');
  weatherContent.classList.add('hidden');

  try {
    const weatherData = await chercherMeteo(cityName);
    renderWeather(weatherData);
    weatherContent.classList.remove('hidden');
  } catch (error) {
    weatherError.textContent = error.message || 'Impossible de récupérer la météo.';
    weatherError.classList.remove('hidden');
  } finally {
    weatherLoader.classList.add('hidden');
  }
}

weatherForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const targetCity = cityInput.value.trim();
  if (!targetCity) {
    alert('Veuillez saisir le nom d\'une ville.');
    return;
  }
  loadWeather(targetCity);
});

async function init() {
  plants = await fetchPlants();
  refreshApp();
  loadWeather('Safi');
}

init();