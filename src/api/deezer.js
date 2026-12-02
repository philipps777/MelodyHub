const API = "https://api.deezer.com";

function requestDeezer(path, params = {}) {
  return new Promise((resolve, reject) => {
    const callbackName = `melodyCallback${Date.now()}${Math.random().toString(16).slice(2)}`;
    const script = document.createElement("script");
    const query = new URLSearchParams({
      ...params,
      output: "jsonp",
      callback: callbackName,
    });

    const timer = setTimeout(
      () => finish(new Error("Сервис отвечает слишком долго. Попробуйте ещё раз.")),
      12000
    );

    function cleanup() {
      clearTimeout(timer);
      delete window[callbackName];
      script.remove();
    }

    function finish(error, data) {
      cleanup();
      if (error) reject(error);
      else if (data?.error) reject(new Error("Не удалось загрузить музыку. Попробуйте позже."));
      else resolve(data);
    }

    window[callbackName] = (data) => finish(null, data);
    script.onerror = () => finish(new Error("Нет соединения с Deezer. Проверьте интернет."));
    script.src = `${API}${path}?${query}`;
    document.body.appendChild(script);
  });
}

export function searchTracks(query, limit = 24) {
  return requestDeezer("/search", { q: query.trim(), limit });
}

export function getPopularTracks(limit = 24) {
  return requestDeezer("/chart/0/tracks", { limit });
}