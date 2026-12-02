export function formatTime(seconds = 0) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

export function readFavorites() {
  try {
    return JSON.parse(localStorage.getItem("melodyhub-favorites") || "[]");
  } catch {
    return [];
  }
}