# Better Weather Explorer 🌡️
**Author:** Ammaela Khan

## Project Plan

### Project Idea
Weather Explorer is a web application that allows users to search for current weather conditions in cities around the world. It is designed for anyone who wants a quick, clean look at live weather data using the OpenWeather API.

### Planned & Added Features
- Search for current weather by entering a city name.
- Display a loading state while fetching weather data.
- Display the city and country, weather description, matching weather emoji, and current temperature in Celsius.
- Display key metrics in a 3-column grid layout (humidity, wind speed, and pressure).
- Save recent valid searches as clickable buttons for quick re-searching.
- Display a clear error message if the input is empty or the city cannot be found.

## Web Links
- **Published application:** https://YOUR-LIVE-SITE-URL.netlify.app
- **GitHub repository:** https://github.com/AmmaelaKhan15/Project3_BetterWeatherExplorer
- **Project video presentation:** https://canva.link/ev99hf0rqx0z9hh

## Wireframe & Design Evolution (Before vs. After)
I started by practicing Tailwind CSS and jQuery while matching the original layout from Project 2, then sketched a new wireframe and built the redesigned interface:

- **Before (Initial Layout & Wireframe):** A single horizontal banner inside the weather bar showing city, temperature, humidity, weather description, and emoji side by side, with a simple search bar and no recent-search history.
- **After (Redesigned Layout & Wireframe):** A centered card container with a subtle gradient background, a **Recent** cities pill row, a structured weather card with location/condition header and weather emoji, a prominent temperature display, and a 3-column stat grid for **Humidity**, **Wind**, and **Pressure**.

*(Include your wireframe sketch and before/after screenshots in your project report or repository folder and reference them here.)*

## About the Application
Users enter a city name and submit the form to retrieve live weather data from the OpenWeather API via jQuery AJAX. The app dynamically builds and fades in a weather card with temperature, conditions, and stats, keeps track of recent searches, and shows an error message if a request fails or a city name is invalid.

## Technologies
- **HTML5** – Page structure, search form, and dynamic containers (`index.html`).
- **Tailwind CSS (CDN)** – Responsive layout, spacing, gradients, cards, and utility styling.
- **JavaScript & jQuery** – Form event handling (`.on("submit")`), asynchronous API requests (`$.ajax`), DOM creation/updates, animations (`.fadeIn()`), and recent search buttons.
- **OpenWeather API** – Current weather data source.
- **Git & GitHub** – Version control and source code hosting.
- **Netlify** – Live web hosting.

## How to Use the Application
1. Open the published Weather Explorer link.
2. Enter a city name in the search input and click **Get Weather** (or press Enter).
3. Wait briefly while the weather data loads.
4. View the temperature, weather condition, emoji, humidity, wind speed, and pressure.
5. Click any recent city pill button to quickly check that city again, or enter a new city.

## Running the Application Locally
1. Clone or download `https://github.com/AmmaelaKhan15/Project3_BetterWeatherExplorer`.
2. Open the `Project3_BetterWeatherExplorer` folder.
3. Open `index.html` in a web browser (an active internet connection is required for Tailwind CSS, jQuery, and the OpenWeather API).

## Known Issues / Limitations
- Requires an active internet connection and a valid OpenWeather API key.
- Displays current weather conditions rather than a multi-day forecast.

## Division of Work
This project was completed individually.

## Self-Assessment and Learning Reflection
Refactoring Weather Explorer for this project taught me how to use jQuery for event handling, `$.ajax()` requests, dynamic DOM creation, and smooth transitions instead of plain JavaScript DOM methods and `fetch`. I first practiced applying Tailwind CSS and jQuery by recreating the earlier layout so I could learn how utility classes work, and then used a wireframe sketch to plan and build the redesigned layout with a 3-column stat grid and recent search buttons.

One of the main challenges was debugging variable scope and exact property names from the OpenWeather JSON response, as well as learning how to initialize Git, link a remote repository, and push updates cleanly to GitHub. Overall, I am proud of how clean the interface turned out and how much more comfortable I feel working with external libraries and APIs.

**My self-assessed project grade:** 8.5/10 points

## Sources and Acknowledgements
- **OpenWeather API** – Current weather data.
- **jQuery** – DOM manipulation, event handling, and AJAX requests.
- **Tailwind CSS – Styling with Utility Classes** – https://tailwindcss.com/docs/styling-with-utility-classes
- **Tailwind CSS Crash Course (YouTube)** – https://www.youtube.com/watch?v=6biMWgD6_JY
- **GitHub & Netlify** – Repository hosting and live deployment.
- **Course Materials & Workshops** – Reference examples and project requirements.

## AI Usage
- **AI Tool Used:** Gemini / ChatGPT
- **How It Was Used:** Used for guidance on refactoring the app to jQuery and Tailwind CSS, improving layout structure and recent search buttons, debugging JavaScript/console errors, and walking through Git commit and push steps.
