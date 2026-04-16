// UI Elements
const searchField = document.getElementById('search-field');
const searchBtn = document.getElementById('search-btn');
const phoneContainer = document.getElementById('phone-container');
const loadingSpinner = document.getElementById('loading-spinner');
const showAllContainer = document.getElementById('show-all-container');
const showAllBtn = document.getElementById('show-all-btn');
const phoneModal = document.getElementById('phone-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalBody = document.getElementById('modal-body');

// State
let allPhonesData = [];
let isShowingAll = false;

// API Endpoints
const API_BASE = 'https://openapi.programming-hero.com/api';


/**
 * Handle the search action
 */
const handleSearch = async () => {
    const searchText = searchField.value.trim();
    if (!searchText) {
        alert('Please enter a phone name to search.');
        return;
    }
    
    // Reset state
    isShowingAll = false;
    allPhonesData = [];
    
    // Show spinner, clear container
    toggleSpinner(true);
    phoneContainer.innerHTML = '';
    showAllContainer.classList.add('hidden');

    try {
        const response = await fetch(`${API_BASE}/phones?search=${searchText}`);
        const data = await response.json();
        
        if (data.status) {
            allPhonesData = data.data;
            if (allPhonesData.length === 0) {
                displayNoResults();
            } else {
                displayPhones(allPhonesData, false);
            }
        } else {
            displayNoResults();
        }
    } catch (error) {
        console.error('Error fetching phones:', error);
        alert('An error occurred while fetching phone data. Please try again.');
    } finally {
        toggleSpinner(false);
    }
};

/**
 * Display phones in the grid container
 * @param {Array} phones - The array of phone objects to display
 * @param {boolean} showAll - Whether to show all results or just first 12
 */
const displayPhones = (phones, showAll = false) => {
    isShowingAll = showAll;
    phoneContainer.innerHTML = '';
    
    // Determine how many to show
    let phonesToDisplay = phones;
    if (!showAll && phones.length > 12) {
        phonesToDisplay = phones.slice(0, 12);
        showAllContainer.classList.remove('hidden');
    } else {
        showAllContainer.classList.add('hidden');
    }

    phonesToDisplay.forEach(phone => {
        const phoneCard = document.createElement('div');
        phoneCard.classList.add('phone-card');
        phoneCard.innerHTML = `
            <img src="${phone.image}" alt="${phone.phone_name}" class="card-img" crossorigin="anonymous">
            <span class="phone-brand">${phone.brand}</span>
            <h3 class="phone-name">${phone.phone_name}</h3>
            <div class="card-actions">
                <button onclick="loadPhoneDetails('${phone.slug}')" class="btn primary-btn">Show Details</button>
            </div>
        `;
        phoneContainer.appendChild(phoneCard);
    });
};

/**
 * Load individual phone details by slug and open modal
 * @param {string} slug - The unique ID/slug of the phone
 */
const loadPhoneDetails = async (slug) => {
    try {
        const response = await fetch(`${API_BASE}/phone/${slug}`);
        const data = await response.json();
        
        if (data.status) {
            showPhoneDetailsModal(data.data);
        } else {
            alert('Phone details not found.');
        }
    } catch (error) {
        console.error('Error fetching phone details:', error);
    }
};

/**
 * Inject details into modal and display it
 * @param {Object} phone - The phone details object
 */
const showPhoneDetailsModal = (phone) => {
    // Generate specs list dynamically
    let featuresHTML = '';
    
    // Make sure mainFeatures exists
    const features = phone.mainFeatures || {};
    const others = phone.others || {};
    
    // Storage
    if (features.storage) featuresHTML += createSpecItem('Storage', features.storage);
    // Display
    if (features.displaySize) featuresHTML += createSpecItem('Display Size', features.displaySize);
    // Chipset
    if (features.chipSet) featuresHTML += createSpecItem('Chipset', features.chipSet);
    // Memory
    if (features.memory) featuresHTML += createSpecItem('Memory', features.memory);
    // Sensors
    if (features.sensors) featuresHTML += createSpecItem('Sensors', features.sensors.join(', '));
    // Release Date
    if (phone.releaseDate) featuresHTML += createSpecItem('Release Date', phone.releaseDate);
    // GPS
    if (others.GPS) featuresHTML += createSpecItem('GPS', others.GPS);
    // Bluetooth
    if (others.Bluetooth) featuresHTML += createSpecItem('Bluetooth', others.Bluetooth);
    
    modalBody.innerHTML = `
        <div class="modal-img-container">
            <img src="${phone.image}" alt="${phone.name}" class="modal-img" crossorigin="anonymous">
        </div>
        <h2 class="modal-title">${phone.name}</h2>
        <div class="spec-list">
            <div class="spec-item">
                <span class="spec-label">Brand</span>
                <span class="spec-value">${phone.brand || 'N/A'}</span>
            </div>
            ${featuresHTML}
        </div>
    `;
    
    phoneModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
};

/**
 * Creates HTML for a specification item
 */
const createSpecItem = (label, value) => {
    return `
        <div class="spec-item">
            <span class="spec-label">${label}</span>
            <span class="spec-value">${value}</span>
        </div>
    `;
};

/**
 * Close the modal
 */
const closeModal = () => {
    phoneModal.classList.add('hidden');
    document.body.style.overflow = 'auto'; // Restore background scrolling
};

/**
 * Display a no results message
 */
const displayNoResults = () => {
    phoneContainer.innerHTML = `
        <div class="initial-msg">
            <h2>No Phones Found</h2>
            <p>Try searching with another keyword.</p>
        </div>
    `;
};

/**
 * Toggle the loading spinner
 * @param {boolean} isLoading 
 */
const toggleSpinner = (isLoading) => {
    if (isLoading) {
        loadingSpinner.classList.remove('hidden');
    } else {
        loadingSpinner.classList.add('hidden');
    }
};

// Handle initial state - load a default search result to make UI lively,
// or wait for user input (following assignment instructions, we wait, but pre-filling or showing initial popular ones is good).
// I will show initial message instead of pre-fetching, to adhere strictly to building a search functional site.

// Event Listeners
searchBtn.addEventListener('click', () => handleSearch());
searchField.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});
showAllBtn.addEventListener('click', () => displayPhones(allPhonesData, true));
closeModalBtn.addEventListener('click', closeModal);
phoneModal.addEventListener('click', (e) => {
    // Close modal if backdrop is clicked
    if (e.target.classList.contains('modal')) {
        closeModal();
    }
});
