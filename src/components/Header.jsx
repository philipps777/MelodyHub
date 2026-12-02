const LANGUAGES = ["en", "ua", "ru"];

export default function Header({
  t,
  language,
  onLanguageChange,
  query,
  onQueryChange,
  onClearQuery,
  onResetHome,
  onChangeTheme,
}) {
  return (
    <header className="topbar">
      <a
        className="brand"
        href="#"
        onClick={(event) => {
          event.preventDefault();
          onResetHome();
        }}
      >
        <span className="brand-mark">♫</span>
        <span>
          Melody<span className="brand-light">Hub</span>
        </span>
      </a>

      <label className="search-box">
        <span>⌕</span>
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={t.search}
          aria-label={t.search}
        />
        {query && (
          <button type="button" onClick={onClearQuery} aria-label={t.clear}>
            ×
          </button>
        )}
      </label>

      <div className="language-switch" aria-label="Choose language">
        {LANGUAGES.map((code) => (
          <button
            key={code}
            type="button"
            className={language === code ? "selected" : ""}
            onClick={() => onLanguageChange(code)}
            aria-pressed={language === code}
          >
            {code.toUpperCase()}
          </button>
        ))}
      </div>

      <button type="button" className="theme-button" onClick={onChangeTheme} title={t.theme}>
        <span className="theme-dot" /> {t.theme}
      </button>
    </header>
  );
}