async function searchMovie() {
    const movie = document.getElementById("movieInput").value.trim();
    const result = document.getElementById("result");

    if (!movie) {
        result.innerHTML = "<p>Please enter a movie name.</p>";
        return;
    }

    const API_KEY = "YOUR_API_KEY";
    const url = `https://www.omdbapi.com/?t=${encodeURIComponent(movie)}&apikey=${API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "False") {
        result.innerHTML = `<p>Movie not found. Try again!</p>`;
        return;
    }

    result.innerHTML = `
        <img class="poster" src="${data.Poster}" alt="Poster" />

        <div class="details">
            <h2>${data.Title} (${data.Year})</h2>
            <p><strong>⭐ IMDb:</strong> ${data.imdbRating}</p>
            <p><strong>Genre:</strong> ${data.Genre}</p>
            <p><strong>Actors:</strong> ${data.Actors}</p>
            <p><strong>Plot:</strong> ${data.Plot}</p>
        </div>
    `;
}