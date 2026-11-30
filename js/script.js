$(function(){ 
    // Select key elements once using jQuery ($ prefix is a helpful convention for jQuery objects)
    const $weatherForm = $(".weatherForm");
    const $cityInput = $(".cityInput");
    const $card = $(".card");
    const $recentSearches = $(".recentSearches");

    // My API key for OpenWeather
    const apiKey = '3ca3661fbb66dfc3df1b40c23ea3cc17';
    let recentCities = [];

    // I use jQuery's .on("submit",...) to get the weather when the form is submitted
    $weatherForm.on("submit", function (event) {

        // Prevents the page from refreshing
        event.preventDefault();

        // Gets the city name from the input and remove extra spaces
        const city = $cityInput.val().trim();
        // Shows an error if the input is empty
        if (!city) {
            displayError("Please enter a city");
            return;
        }

       fetchWeather(city);
    });

// This function gets the weather data from the OpenWeather API using jQuery's $.ajax()
  function fetchWeather(city) {
        // Builds the API URL with the city name and my API key
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

        $card
            .removeClass("hidden")
            .html('<p class="text-center text-slate-500 font-medium py-6">Fetching weather data...</p>');

      $.ajax({
        url: apiUrl,
        method:"GET",
        dataType:"json",
        success:function(data){
            displayWeatherInfo(data);
            addRecentCity(data.name);
            $cityInput.val(""); //Clear input after successful search
        },
        error:function(){
            displayError("Cloud not fetch weather data. Please check the city name.");
        }
      });
    }
    // This function builds weather elements with jQuery and styles them with Tailwind utility classes 
    function displayWeatherInfo(data) {

        // Picks out the weather details I need from the API response
        const {
            name: city,
            sys: {country},
            main: { temp, humidity, pressure },
            wind: { speed },
            weather: [{ description, id }]
        } = data;
        const $weatherBox = $("<div>").addClass(
        "bg-gradient-to-br from-sky-600 to-blue-700 text-white p-6 rounded-2xl shadow-md"
        );

        // Top row: City/Country + Weather Emoji
        const $topRow = $("<div>").addClass("flex items-center justify-between border-b border-sky-400/40 pb-4");
        const $locationInfo = $("<div>").append(
            $("<h2>").addClass("text-2xl font-bold").text(`${city}, ${country}`),
            $("<p>").addClass("text-sky-100 capitalize text-sm mt-0.5").text(description)
        );
        const $emoji = $("<span>").addClass("text-5xl").text(getWeatherEmoji(id));
        $topRow.append($locationInfo, $emoji);

        // Middle: Main Temperature
        const $mainTemp = $("<div>").addClass("my-5 text-center").append(
            $("<p>").addClass("text-5xl font-extrabold tracking-tight").text(`${temp.toFixed(1)}°C`)
        );

        // Bottom: 3-column stat grid (Feels Like, Humidity, Wind)
        const $statsGrid = $("<div>").addClass("grid grid-cols-3 gap-3 text-center");

        $statsGrid.append(
            createStatBox("Humidity", `${humidity}%`),
            createStatBox("Wind", `${speed.toFixed(1)} m/s`),
            createStatBox("Pressure", `${pressure} hPa`)
        );

        $weatherBox.append($topRow, $mainTemp, $statsGrid);

        $card
            .empty()
            .removeClass("hidden")
            .hide()
            .append($weatherBox)
            .fadeIn(250);
    }

    // Helper function to avoid repeating stat card markup
    function createStatBox(label, value) {
        return $("<div>")
            .addClass("bg-white/15 rounded-xl p-3")
            .append(
                $("<p>").addClass("text-xs uppercase tracking-wider text-sky-100").text(label),
                $("<p>").addClass("text-base font-bold mt-1").text(value)
            );
    }

    // Saves up to 4 recent valid searches and render clickable buttons
    function addRecentCity(cityName) {
        recentCities = recentCities.filter(c => c.toLowerCase() !== cityName.toLowerCase());
        recentCities.unshift(cityName);
        if (recentCities.length > 4) recentCities.pop();

        $recentSearches.empty().removeClass("hidden").addClass("flex");
        $recentSearches.append($("<span>").addClass("text-xs font-semibold text-slate-500").text("Recent:"));

        recentCities.forEach(function (city) {
            const $btn = $("<button>")
                .attr("type", "button")
                .addClass("text-xs font-medium bg-sky-100 hover:bg-sky-200 text-sky-800 px-3 py-1 rounded-full transition cursor-pointer")
                .text(city)
                .on("click", function () {
                    fetchWeather(city);
                });

            $recentSearches.append($btn);
        });
    }
    // Pulls the emoji corresmonding to each number and weather
    function getWeatherEmoji(weatherId) {
        switch (true) {
            case weatherId >= 200 && weatherId < 300: return "🌩️";
            case weatherId >= 300 && weatherId < 600: return "🌧️";
            case weatherId >= 600 && weatherId < 700: return "☃️";
            case weatherId >= 700 && weatherId < 800: return "😶‍🌫️";
            case weatherId === 800: return "☀️";
            case weatherId >= 801 && weatherId < 810: return "☁️";
            default: return "🌡️";
        }
    }

    function displayError(message) {
        const $errorBox = $("<div>")
            .addClass("bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium text-center")
            .text(message);

        $card
            .empty()
            .removeClass("hidden")
            .hide()
            .append($errorBox)
            .fadeIn(200);
    }
});