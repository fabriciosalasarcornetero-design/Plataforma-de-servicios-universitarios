// MODELO: persistencia de favoritos en localStorage.
const STORAGE_KEY = "campus-servicios:favorites";

export function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveFavorites(favorites) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // localStorage no disponible: se ignora silenciosamente
  }
}
