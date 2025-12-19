const API_URL = "https://www.omdbapi.com/?apikey=4d01ae27&s=";

document.getElementById("searchBtn").addEventListener("click", searchMovie);

async function searchMovie() {
    const query = document.getElementById("inputtext").value.trim();
    const errorBox = document.getElementById("error");
    const movieBox = document.getElementById("movies");

    errorBox.innerText = "";
    movieBox.innerHTML = "";

    if (query === "") {
        errorBox.innerText = "Please enter a movie name";
        return;
    }

    try {
        const response = await fetch(API_URL + query);
        const data = await response.json();

        if (data.Response === "False") {
            errorBox.innerText = "No movies found";
            return;
        }

        displayMovies(data.Search);

    } catch (error) {
        errorBox.innerText = "Something went wrong";
    }
}

function displayMovies(movieList) {
    const movieBox = document.getElementById("movies");

    movieList.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";

        const poster =
            movie.Poster === "N/A"
                ? "https://via.placeholder.com/200x300"
                : movie.Poster;

        card.innerHTML = `
            <img src="${poster}">
            <div class="movie-info">
                <h3>${movie.Title}</h3>
                <p>Year: ${movie.Year}</p>
                <p>Type: ${movie.Type}</p>
            </div>
        `;

        movieBox.appendChild(card);
    });
}
