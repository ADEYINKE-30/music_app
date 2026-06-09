/**
 * UI Module - Handles all DOM manipulation and UI updates
 */

const UI = {
    elements: {
        searchInput: null,
        searchBtn: null,
        resultsContainer: null,
        loadingSpinner: null,
        errorMessage: null
    },

    /**
     * Initialize UI elements and cache them
     */
    init() {
        this.elements.searchInput = document.getElementById('searchInput');
        this.elements.searchBtn = document.getElementById('searchBtn');
        this.elements.resultsContainer = document.getElementById('resultsContainer');
        this.elements.loadingSpinner = document.getElementById('loadingSpinner');
        this.elements.errorMessage = document.getElementById('errorMessage');
    },

    /**
     * Show loading state
     */
    showLoading() {
        this.elements.loadingSpinner.classList.remove('hidden');
        this.elements.errorMessage.classList.add('hidden');
        this.clearResults();
    },

    /**
     * Hide loading state
     */
    hideLoading() {
        this.elements.loadingSpinner.classList.add('hidden');
    },

    /**
     * Show error message
     * @param {string} message - Error message to display
     */
    showError(message) {
        this.elements.errorMessage.textContent = message;
        this.elements.errorMessage.classList.remove('hidden');
        this.elements.loadingSpinner.classList.add('hidden');
    },

    /**
     * Hide error message
     */
    hideError() {
        this.elements.errorMessage.classList.add('hidden');
    },

    /**
     * Clear all results from container
     */
    clearResults() {
        this.elements.resultsContainer.innerHTML = '';
    },

    /**
     * Display search results
     * @param {Array} songs - Array of song objects
     */
    displayResults(songs) {
        this.hideLoading();
        
        if (songs.length === 0) {
            this.elements.resultsContainer.innerHTML = '<div class="empty-state"><p>😔 No songs found. Try a different search!</p></div>';
            return;
        }

        this.clearResults();
        songs.forEach(song => {
            const card = this.createSongCard(song);
            this.elements.resultsContainer.appendChild(card);
        });
    },

    /**
     * Create a song card element
     * @param {Object} song - Song object
     * @returns {HTMLElement} Song card element
     */
    createSongCard(song) {
        const card = document.createElement('div');
        card.className = 'song-card';

        const albumCover = document.createElement('img');
        albumCover.className = 'album-cover';
        albumCover.src = song.cover;
        albumCover.alt = `${song.album} cover`;
        albumCover.onerror = () => {
            albumCover.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23404040" width="200" height="200"/%3E%3Ctext x="100" y="100" font-size="40" fill="%23b3b3b3" text-anchor="middle" dy=".3em"%3E🎵%3C/text%3E%3C/svg%3E';
        };

        const songInfo = document.createElement('div');
        songInfo.className = 'song-info';

        const title = document.createElement('h3');
        title.className = 'song-title';
        title.textContent = song.title;

        const artist = document.createElement('p');
        artist.className = 'artist-name';
        artist.textContent = song.artist;

        songInfo.appendChild(title);
        songInfo.appendChild(artist);

        // Audio player
        const audioPlayer = this.createAudioPlayer(song);

        card.appendChild(albumCover);
        card.appendChild(songInfo);
        card.appendChild(audioPlayer);

        return card;
    },

    /**
     * Create audio player for a song
     * @param {Object} song - Song object
     * @returns {HTMLElement} Audio player element
     */
    createAudioPlayer(song) {
        const playerContainer = document.createElement('div');
        playerContainer.className = 'audio-player';

        if (song.previewUrl) {
            const audio = document.createElement('audio');
            audio.controls = true;
            audio.src = song.previewUrl;

            playerContainer.appendChild(audio);

            // Add control buttons
            const controls = document.createElement('div');
            controls.className = 'audio-controls';

            const listenBtn = document.createElement('button');
            listenBtn.className = 'control-btn';
            listenBtn.textContent = '🎧 Full Song';
            listenBtn.onclick = () => window.open(song.link, '_blank');

            controls.appendChild(listenBtn);
            playerContainer.appendChild(controls);
        } else {
            const noPreview = document.createElement('p');
            noPreview.style.fontSize = '0.85rem';
            noPreview.style.color = '#b3b3b3';
            noPreview.style.margin = '0';
            noPreview.textContent = 'Preview not available';

            playerContainer.appendChild(noPreview);
        }

        return playerContainer;
    },

    /**
     * Get search input value
     * @returns {string} Search query
     */
    getSearchQuery() {
        return this.elements.searchInput.value.trim();
    },

    /**
     * Clear search input
     */
    clearSearchInput() {
        this.elements.searchInput.value = '';
    },

    /**
     * Focus search input
     */
    focusSearchInput() {
        this.elements.searchInput.focus();
    }
};
