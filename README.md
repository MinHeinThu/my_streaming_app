# Anime World - Streaming Application

A responsive, modern frontend for an anime streaming platform, built with HTML5, CSS3, and Vanilla JavaScript.

## Features

- **Responsive Design**: Optimized for desktops, tablets, and mobile devices.
- **Dynamic Homepage**: Features an automatic image carousel/slider and trending sections.
- **Dedicated Browse Pages**:
  - **Movies**: A grid view of available anime movies.
  - **TV Series**: A collection of popular TV series.
  - **Most Popular**: A curated list of top-rated anime.
- **Mobile-First Experience**:
  - Custom "List View" for content on mobile devices for improved readability.
  - Smooth mobile navigation menu.
- **Interactive Elements**:
  - Hover effects on cards (desktop).
  - "Play Now" buttons for immediate action.
  - Search bar and login button placeholders.

## Project Structure

```
my_streaming_app/
├── index.html          # Homepage with carousel and trending/recommendations
├── movies.html         # Movies category page
├── tv_series.html      # TV Series category page
├── popular.html        # Most Popular category page
├── index.css           # Gloabl styles and responsive media queries
├── index.js            # Carousel logic and mobile menu toggling
├── img/                # General assets and carousel images
├── movies_img/         # Movie posters
└── tv_series/          # TV Series posters
```

## Setup & Usage

1.  Clone or download the repository.
2.  Open `index.html` in any modern web browser.
3.  Navigate through the menu to explore different categories.

## detailed Features

### Homepage (`index.html`)

- **Carousel**: Auto-playing slider featuring top anime like One Piece, Attack on Titan, and Bleach.
- **Trending Section**: Grid of currently trending content.
- **Genres**: Quick access to categories.

### Content Pages (`movies.html`, `tv_series.html`, `popular.html`)

- **Desktop**: 3-column grid layout with hover-reveal descriptions.
- **Mobile**: 1-column list layout with poster on the left and details on the right, ensuring descriptions are fully readable without truncation.
- **Play Button**: Dedicated button on each card to simulate playback start.

## Technologies Used

- **HTML5**: Semantic structure.
- **CSS3**: Grid, Flexbox, Animations, Media Queries.
- **JavaScript**: basic DOM manipulation for interactivity.
