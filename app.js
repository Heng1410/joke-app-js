import { fetchRandomJoke } from "./api.js";
import {
  getFavorites,
  addToFavorites as saveFav,
  deleteFavorite,
  getUserJokes,
  saveUserJokes,
  saveFavorites,
} from "./storage.js";

let currentSetup = "";
let currentDelivery = "";
let answerVisible = false;

const randomJokeBox = document.getElementById("randomJoke");

document.getElementById("newJokeBtn").addEventListener("click", async () => {
  const data = await fetchRandomJoke();
  currentSetup = data.setup;
  currentDelivery = data.delivery;
  answerVisible = false;
  renderRandomJoke();
});
function toggleAnswer() {
  answerVisible = !answerVisible;
  renderRandomJoke();
}
function renderRandomJoke() {
  randomJokeBox.innerHTML = `
      <h3>Q: ${currentSetup}</h3>
    <div id="answerContainer"></div>
    <div id="actionBtnContainer"></div>
    `;

  const answerContainer = document.getElementById("answerContainer");
  const actionBtnContainer = document.getElementById("actionBtnContainer");

  if (answerVisible) {
    answerContainer.innerHTML = `<p>A: ${currentDelivery}</p>`;
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = "⭐ Add to Favorite";
    btn.addEventListener("click", () => {
      saveFav(currentSetup, currentDelivery);
      renderFavorites();
    });
    actionBtnContainer.appendChild(btn);
  } else {
    const btn = document.createElement("button");
    btn.className = "btn accent";
    btn.textContent = "Show Answer";
    btn.addEventListener("click", toggleAnswer);
    actionBtnContainer.appendChild(btn);
  }
}
// favorite
const favGrid = document.getElementById("favoritesGrid");

function renderFavorites() {
  const favorites = getFavorites();
  favGrid.innerHTML = favorites
    .map(
      (f) => `
      <div class="jokeCard">
        <h4>Q: ${f.setup}</h4>
        <p>A: ${f.delivery}</p>
       <button onclick = "deleteFavorite(${f.id})" class="btn danger">Delete</button>   
      </div>
    `
    )
    .join("");
}
window.renderFavorites = renderFavorites;
window.deleteFavorite = (id) => {
  deleteFavorite(id);
  renderFavorites();
};

// user jokes
let userJokes = getUserJokes();
let editIndex = null;

const userGrid = document.getElementById("userJokesGrid");

document.getElementById("saveJokeBtn").addEventListener("click", () => {
  const title = document.getElementById("jokeTitle").value;
  const content = document.getElementById("jokeContent").value;

  if (!title || !content) {
    return alert("Please provide both title and content");
  }
  if (editIndex !== null) {
    userJokes[editIndex] = { title, content };
    editIndex = null;
  } else {
    userJokes.push({ id: Date.now(), title, content });
  }
  saveUserJokes(userJokes);
  renderUserJokes();
});
function renderUserJokes() {
  userGrid.innerHTML = userJokes
    .map(
      (j, i) =>
        `  <div class="joke-card">
        <h3>Q: ${j.title}</h3>
        <p>A: ${j.content}</p>
        <button onclick="editJoke(${i})">✏ Edit</button>
        <button onclick="deleteJoke(${i})">🗑 Delete</button>
      </div>`
    )
    .join("");
}

function editJoke(i) {
  document.getElementById("jokeTitle").value = userJokes[i].title;
  document.getElementById("jokeContent").value = userJokes[i].content;
  editIndex = i;
}
function deleteJoke(i) {
  userJokes.splice(i, 1);
  saveUserJokes(userJokes);
  renderUserJokes();
}
window.editJoke = editJoke;
window.deleteJoke = deleteJoke;
renderFavorites();
renderUserJokes();
