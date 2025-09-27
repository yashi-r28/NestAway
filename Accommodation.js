// HTML Elements
const listingsContainer = document.querySelector('.listings');
const genderFilter = document.getElementById('genderFilter');
const typeFilter = document.getElementById('typeFilter');

// Track favorites in localStorage
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Fetch and display listings
let allListings = [];

fetch('Accommodation.json')
  .then(res => res.json())
  .then(data => {
    allListings = data;
    renderListings(data);
  })
  .catch(err => {
    listingsContainer.innerHTML = `<p>Failed to load listings. Please try again later.</p>`;
    console.error(err);
  });

// Render cards to DOM
function renderListings(listings) {
  listingsContainer.innerHTML = ''; // Clear previous
  listings.forEach(listing => {
    const card = document.createElement('div');
    card.className = 'card';

    const isFav = favorites.includes(listing.id);

    card.innerHTML = `
      <h3>${listing.name}</h3>
      <div class="card-content">
        <p><strong>Location:</strong> ${listing.location}</p>
        <p><strong>Type:</strong> ${listing.type}</p>
        <p><strong>Gender:</strong> ${listing.gender}</p>
        <p><strong>Rent:</strong> ₹${listing.rent}</p>
        <p><strong>Contact:</strong> ${listing.contact}</p>
      </div>
      <button class="favorite ${isFav ? 'active' : ''}" data-id="${listing.id}">♥</button>
    `;

    listingsContainer.appendChild(card);
  });

  attachFavoriteEvents();
}

// Add favorite click listeners
function attachFavoriteEvents() {
  document.querySelectorAll('.favorite').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.getAttribute('data-id');
      if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
        button.classList.remove('active');
      } else {
        favorites.push(id);
        button.classList.add('active');
      }
      localStorage.setItem('favorites', JSON.stringify(favorites));
    });
  });
}

// Apply filters
function applyFilters() {
  let filtered = [...allListings];

  const selectedGender = genderFilter.value;
  const selectedType = typeFilter.value;

  if (selectedGender !== 'all') {
    filtered = filtered.filter(item => item.gender.toLowerCase() === selectedGender.toLowerCase());
  }
  if (selectedType !== 'all') {
    filtered = filtered.filter(item => item.type.toLowerCase() === selectedType.toLowerCase());
  }

  renderListings(filtered);
}

// Attach filter events
genderFilter.addEventListener('change', applyFilters);
typeFilter.addEventListener('change', applyFilters);
