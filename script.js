const API_KEY = "f4ff2829";

const movieInput = document.getElementById("movieInput");
const movieList = document.getElementById("movieList");
const favoritesList = document.getElementById("favoritesList");
const historyList = document.getElementById("historyList");
const loader = document.getElementById("loader");
const themeBtn = document.getElementById("themeBtn");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let history = JSON.parse(localStorage.getItem("history")) || [];

themeBtn.onclick = () => {
  document.body.classList.toggle("dark");
};

function showLoader(show) {
  loader.classList.toggle("hidden", !show);
}

async function searchMovies() {
  const query = movieInput.value;
  if (!query) return alert("Enter movie name");

  showLoader(true);

  const url = `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();

  showLoader(false);

  if (data.Response === "False") {
    movieList.innerHTML = "<p>No movies found</p>";
    return;
  }

  saveHistory(query);
  displayMovies(data.Search);
}

function displayMovies(movies) {
  movieList.innerHTML = "";
  movies.forEach(movie => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${movie.Poster}" alt="">
      <h4>${movie.Title}</h4>
      <p>${movie.Year}</p>
      <button onclick="addFavorite('${movie.imdbID}')">❤️ Favorite</button>
    `;
    movieList.appendChild(card);
  });
}

async function addFavorite(id) {
  const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);
  const movie = await res.json();

  favorites.push(movie);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  showFavorites();
}

function showFavorites() {
  favoritesList.innerHTML = "";
  favorites.forEach(movie => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${movie.Poster}">
      <h4>${movie.Title}</h4>
      <button onclick="removeFavorite('${movie.imdbID}')">❌ Remove</button>
    `;
    favoritesList.appendChild(card);
  });
}

function removeFavorite(id) {
  favorites = favorites.filter(m => m.imdbID !== id);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  showFavorites();
}

function saveHistory(query) {
  history.unshift(query);
  history = history.slice(0, 5);
  localStorage.setItem("history", JSON.stringify(history));
  showHistory();
}

function showHistory() {
  historyList.innerHTML = "";
  history.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    historyList.appendChild(li);
  });
}

showFavorites();
showHistory();
