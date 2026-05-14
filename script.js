"use strict";

const API_URL = "https://api.tvmaze.com/shows";
let moviesData = [];

const moviesContainer = document.getElementById("moviesContainer");
const errorContainer = document.getElementById("errorContainer");
const searchInput = document.getElementById("searchInput");
const sortNameBtn = document.getElementById("sortNameBtn");
const sortRatingBtn = document.getElementById("sortRatingBtn");

async function fetchMovies() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`Помилка: ${response.status}`);

        const data = await response.json();
        moviesData = data.slice(0, 50);
        renderMovies(moviesData);

    } catch (error) {
        errorContainer.textContent = "Не вдалося завантажити дані фільмів.";
        errorContainer.classList.remove("hidden");
    }
}

const renderMovies = (movies) => {
    moviesContainer.innerHTML = "";

    moviesContainer.innerHTML = movies.map(movie => {
        const { name, rating, image, genres } = movie;

        const imgSrc = image ? image.medium : "https://via.placeholder.com/210x295?text=No+Photo";
        const showRating = rating?.average || "N/A";
        const showGenres = genres?.length > 0 ? genres.join(", ") : "N/A";

        return `
            <div class="movie-card">
                <img src="${imgSrc}" alt="${name}">
                <h3>${name}</h3>
                <p><strong>Рейтинг:</strong> ${showRating}</p>
                <p><strong>Жанри:</strong> ${showGenres}</p>
            </div>
        `;
    }).join("");
};

searchInput.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase().trim();
    const filtered = moviesData.filter(m => m.name.toLowerCase().includes(term));
    renderMovies(filtered);
});

sortNameBtn.addEventListener("click", () => {
    const sorted = [...moviesData].sort((a, b) => a.name.localeCompare(b.name));
    renderMovies(sorted);
});

sortRatingBtn.addEventListener("click", () => {
    const sorted = [...moviesData].sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0));
    renderMovies(sorted);
});

fetchMovies();