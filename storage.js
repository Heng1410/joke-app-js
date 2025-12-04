const FAVORITE_KEY = "joke_favorites_v1";
const USER_JOKE_KEY = "user_jokes_v1";

export function getFavorites() {
  return JSON.parse(localStorage.getItem(FAVORITE_KEY) || "[]");
}
export function saveFavorites(arr) {
  localStorage.setItem(FAVORITE_KEY, JSON.stringify(arr));
}
export function addToFavorites(setup, delivery) {
    const favorites = getFavorites();
    const item = { id: Date.now(), setup, delivery };
    const updated = [...favorites, item];
    saveFavorites(updated);
    return item;
}
export function deleteFavorite(id) {
    const updated = getFavorites().filter((f) => f.id !== id);
    saveFavorites([...updated]);
}
// user joke
export function getUserJokes(){
    return JSON.parse(localStorage.getItem(USER_JOKE_KEY) || "[]");
}
export function saveUserJokes(arr){
    localStorage.setItem(USER_JOKE_KEY, JSON.stringify(arr));
}