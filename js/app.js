/**
 * Main App Module - Orchestrates the application
 */

const App = {
    /**
     * Initialize the application
     */
    init() {
        UI.init();
        this.attachEventListeners();
        UI.focusSearchInput();
    },

    /**
     * Attach event listeners to UI elements
     */
    attachEventListeners() {
        // Search button click
        UI.elements.searchBtn.addEventListener('click', () => this.handleSearch());

        // Enter key on search input
        UI.elements.searchInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                this.handleSearch();
            }
        });
    },

    /**
     * Handle search functionality
     */
    async handleSearch() {
        const query = UI.getSearchQuery();

        if (!query) {
            UI.showError('Please enter a search query');
            return;
        }

        UI.showLoading();

        try {
            const songs = await API.searchSongs(query);
            UI.displayResults(songs);
        } catch (error) {
            UI.showError(error.message);
        }
    }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
