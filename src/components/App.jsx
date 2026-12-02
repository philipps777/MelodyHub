import { useEffect, useRef, useState } from "react";
import { getPopularTracks, searchTracks } from "../api/deezer";
import { translations } from "../i18n/translations";
import { readFavorites } from "../utils/format";
import Header from "./Header";
import Hero from "./Hero";
import TrackGrid from "./TrackGrid";
import PlayerBar from "./PlayerBar";
import "../styles/melody.css";

const THEMES = ["violet", "ocean", "sunset", "mint", "rose"];

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("melodyhub-theme") || "violet");
  const [language, setLanguage] = useState(() => localStorage.getItem("melodyhub-language") || "ru");
  const t = translations[language] || translations.ru;

  const [tab, setTab] = useState("popular");
  const [query, setQuery] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [tracks, setTracks] = useState([]);
  const [favorites, setFavorites] = useState(readFavorites);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [current, setCurrent] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  const isFavorites = tab === "favorites";
  const isSearching = query.trim().length > 0;

  useEffect(() => {
    localStorage.setItem("melodyhub-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("melodyhub-language", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("melodyhub-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (isFavorites) {
      setTracks(favorites);
      setLoading(false);
      setError("");
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const result = isSearching ? await searchTracks(query, 24) : await getPopularTracks(24);
        if (!cancelled) setTracks(result.data || []);
      } catch (err) {
        if (!cancelled) setError(t[err.message] || t.genericError);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, isSearching ? 350 : 0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, isSearching, isFavorites, favorites, language, reloadKey, t]);

  function toggleFavorite(track) {
    setFavorites((old) =>
      old.some((item) => item.id === track.id)
        ? old.filter((item) => item.id !== track.id)
        : [...old, track]
    );
  }

  async function playTrack(track) {
    const audio = audioRef.current;
    if (!track.preview || !audio) return;

    if (current?.id === track.id) {
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
      return;
    }

    audio.src = track.preview;
    setCurrent(track);
    setProgress(0);
    audio.play().catch(() => setError(t.playError));
  }

  function changeTheme() {
    const next = (THEMES.indexOf(theme) + 1) % THEMES.length;
    setTheme(THEMES[next]);
  }

  function handleSeek(nextTime) {
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
      setProgress(nextTime);
    }
  }

  return (
    <div className={`melody-app theme-${theme}`} lang={language === "ua" ? "uk" : language}>
      <audio
        ref={audioRef}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(event) => setProgress(event.currentTarget.currentTime)}
      />

      <Header
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        query={query}
        onQueryChange={(value) => {
          setQuery(value);
          setTab("popular");
        }}
        onClearQuery={() => setQuery("")}
        onResetHome={() => {
          setTab("popular");
          setQuery("");
        }}
        onChangeTheme={changeTheme}
      />

      <main className="content">
        <Hero t={t} />

        <section className="library">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{t.collection}</span>
              <h2>
                {isFavorites ? t.favorites : isSearching ? t.results : t.popularTracks}
              </h2>
            </div>
            <nav className="tabs" aria-label="Sections">
              <button
                type="button"
                className={!isFavorites ? "active" : ""}
                onClick={() => setTab("popular")}
              >
                {t.popular}
              </button>
              <button
                type="button"
                className={isFavorites ? "active" : ""}
                onClick={() => setTab("favorites")}
              >
                {t.favorites} <span>{favorites.length}</span>
              </button>
            </nav>
          </div>

          <TrackGrid
            t={t}
            tracks={tracks}
            favorites={favorites}
            current={current}
            playing={playing}
            loading={loading}
            error={error}
            isFavorites={isFavorites}
            onRetry={() => setReloadKey((k) => k + 1)}
            onPlay={playTrack}
            onToggleFavorite={toggleFavorite}
          />
        </section>
      </main>

      <footer className="footer">
        <span>MelodyHub</span>
        <span>{t.footerText}</span>
        <a href="https://www.deezer.com" target="_blank" rel="noreferrer">
          {t.deezer}
        </a>
      </footer>

      <PlayerBar
        t={t}
        current={current}
        playing={playing}
        progress={progress}
        onTogglePlay={playTrack}
        onSeek={handleSeek}
      />
    </div>
  );
}