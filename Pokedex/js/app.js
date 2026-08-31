const searchForm = document.getElementById('search-form');
const pokemonInput = document.getElementById('pokemon-input');
const messageBox = document.getElementById('message');
const pokemonCard = document.getElementById('pokemon-card');

const fallbackImage = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png';

function setMessage(text, type = 'info') {
  messageBox.textContent = text;
  messageBox.className = 'message';

  if (type === 'loading') {
    messageBox.classList.add('loading');
  }

  if (type === 'error') {
    messageBox.classList.add('error');
  }

  if (type === 'success') {
    messageBox.classList.add('success');
  }
}

function hidePokemonCard() {
  pokemonCard.classList.add('hidden');
  pokemonCard.innerHTML = '';
}

function createStatLine(label, value) {
  const item = document.createElement('li');
  item.innerHTML = `<span class="stat-list__name">${label}</span><strong>${value}</strong>`;
  return item;
}

function renderPokemon(data) {
  const imageUrl =
    data.sprites?.other?.['official-artwork']?.front_default ||
    data.sprites?.front_default ||
    fallbackImage;

  const types = data.types
    .map((item) => item.type.name)
    .map((name) => `<span class="type-badge">${name}</span>`) 
    .join('');

  const abilities = data.abilities
    .map((item) => item.ability.name)
    .slice(0, 5)
    .map((name) => `<li>${name}</li>`)
    .join('');

  const stats = data.stats
    .slice(0, 6)
    .map((stat) => createStatLine(stat.stat.name, stat.base_stat));

  const cardContent = `
    <div class="pokemon-card__image-wrap">
      <img
        class="pokemon-card__image"
        src="${imageUrl}"
        alt="${data.name}"
        onerror="this.src='${fallbackImage}'"
      />
    </div>

    <div class="pokemon-card__content">
      <div class="pokemon-card__header">
        <h2 class="pokemon-card__name">${data.name}</h2>
        <span class="pokemon-card__id">#${data.id}</span>
      </div>

      <div class="pokemon-card__types">${types}</div>

      <div class="pokemon-info">
        <div class="info-item">
          <span class="info-item__label">Altura</span>
          <span class="info-item__value">${data.height / 10} m</span>
        </div>
        <div class="info-item">
          <span class="info-item__label">Peso</span>
          <span class="info-item__value">${data.weight / 10} kg</span>
        </div>
      </div>

      <div class="pokemon-card__section">
        <h2>Habilidades</h2>
        <ul class="skill-list">${abilities}</ul>
      </div>

      <div class="pokemon-card__section">
        <h2>Estadísticas</h2>
        <ul class="stat-list"></ul>
      </div>
    </div>
  `;

  pokemonCard.innerHTML = cardContent;

  const statList = pokemonCard.querySelector('.stat-list');
  stats.forEach((statItem) => statList.appendChild(statItem));
  pokemonCard.classList.remove('hidden');
}

async function searchPokemon(event) {
  event.preventDefault();

  const query = pokemonInput.value.trim();

  if (!query) {
    hidePokemonCard();
    setMessage('Ingresa el nombre o número de un Pokémon.', 'error');
    return;
  }

  setMessage('Cargando...', 'loading');
  hidePokemonCard();

  try {
    // fetch() devuelve una Promise que se resuelve con la respuesta del servidor.
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(query.toLowerCase())}`);

    if (!response.ok) {
      if (response.status === 404) {
        setMessage('No se encontró ese Pokémon. Intenta con otro nombre o número.', 'error');
        return;
      }

      throw new Error('La API respondió con un error.');
    }

    // response.json() convierte la respuesta en un objeto JavaScript.
    const data = await response.json();

    renderPokemon(data);
    setMessage('Pokémon encontrado.', 'success');
  } catch (error) {
    setMessage('Hubo un problema de conexión o la API no está disponible.', 'error');
  }
}

searchForm.addEventListener('submit', searchPokemon);
