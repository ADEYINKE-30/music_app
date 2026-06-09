/**
 * API Module - Handles all Deezer API calls
 */

const API = {
    BASE_URL: 'https://api.deezer.com',
    
    /**
     * Search for songs using Deezer API
     * @param {string} query - Search query
     * @returns {Promise<Array>} Array of song objects
     */
    async searchSongs(query) {
        if (!query.trim()) {
            throw new Error('Search query cannot be empty');
        }

        try {
            const url = `${this.BASE_URL}/search?q=${encodeURIComponent(query)}&limit=20`;
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();

            if (!data.data || data.data.length === 0) {
                return [];
            }

            return data.data.map(track => this.formatTrackData(track));
        } catch (error) {
            console.error('Error fetching from Deezer API:', error);
            throw new Error('Failed to fetch songs. Please try again.');
        }
    },

    /**
     * Format track data from API response
     * @param {Object} track - Raw track object from API
     * @returns {Object} Formatted track object
     */
    formatTrackData(track) {
        return {
            id: track.id,
            title: track.title,
            artist: track.artist.name,
            album: track.album.title,
            cover: track.album.cover_medium || track.album.cover,
            previewUrl: track.preview,
            duration: track.duration,
            link: track.link
        };
    }
};
