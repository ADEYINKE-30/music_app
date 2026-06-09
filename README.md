# MusicFinder - A Mini Music App

A lightweight, pure vanilla JavaScript music search application powered by the Deezer API.

## Features

✨ **Search Songs** - Find millions of songs from Deezer's database
🎵 **Beautiful Cards** - Display song results with album covers, titles, and artist names
🎧 **Audio Preview** - Listen to 30-second previews directly in the app
📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
🎨 **Modern UI** - Dark theme inspired by popular music streaming apps
⚡ **No Dependencies** - Pure HTML, CSS, and JavaScript

## Project Structure

```
music_app/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styling
├── js/
│   ├── api.js          # Deezer API integration
│   ├── ui.js           # UI/DOM manipulation
│   └── app.js          # Main application logic
└── README.md           # This file
```

## How to Use

1. Open `index.html` directly in your web browser
2. Type a song name, artist name, or any search term in the search bar
3. Click the "Search" button or press Enter
4. Browse the results with album covers and song details
5. Click the play button on the audio player to listen to a 30-second preview
6. Click the "🎧 Full Song" button to open the full song on Deezer

## Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables and Grid/Flexbox
- **JavaScript (ES6+)** - Async/await, fetch API, DOM manipulation
- **Deezer API** - Free access to music data

### Code Organization

- **api.js** - Handles all API calls to Deezer
- **ui.js** - Manages DOM elements and UI updates
- **app.js** - Orchestrates app flow and event listeners

### Features Breakdown

#### Search Functionality
- Accepts any search query (song name, artist, album)
- Retrieves up to 20 results from Deezer
- Shows loading state during search
- Displays error messages for failed requests

#### Song Cards Display
- Grid layout that adapts to different screen sizes
- Shows album cover, song title, and artist name
- Hover effects for better interactivity
- Fallback image if cover art is unavailable

#### Audio Player
- Native HTML5 audio player with controls
- 30-second preview clips from Deezer
- "Full Song" button links to Deezer website
- Graceful handling of unavailable previews

#### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Optimized touch targets for mobile devices

## Browser Support

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## API Usage

Uses the **Deezer Search API** (free, no authentication required):
```
GET https://api.deezer.com/search?q={query}&limit={limit}
```

No API key needed for basic search functionality.

## Performance

- Average search response time: < 1 second
- Optimized CSS with minimal repaints
- Efficient DOM manipulation
- Clean separation of concerns

## Notes

- Preview clips are limited to 30 seconds as per Deezer's API
- No authentication required - uses public Deezer API
- Works completely offline once loaded (for searches already performed)
- No build tools or package managers needed

## Future Enhancements

Possible improvements:
- Search history/saved favorites
- Advanced filters (year, genre, popularity)
- Playlist creation
- User authentication with Deezer
- Dark/Light theme toggle
- Keyboard shortcuts

## License

This project is open source and available for educational purposes.

---

Built with ❤️ using vanilla JavaScript and Deezer API
