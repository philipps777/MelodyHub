export default function Header({ query, onQueryChange, onClearQuery, onResetHome, onChangeTheme }) {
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
          placeholder="Найти песню или исполнителя..."
          aria-label="Поиск музыки"
        />
        {query && (
          <button type="button" onClick={onClearQuery} aria-label="Очистить поиск">
            ×
          </button>
        )}
      </label>

      <button type="button" className="theme-button" onClick={onChangeTheme} title="Сменить цветовую тему">
        <span className="theme-dot" /> Цвет
      </button>
    </header>
  );
}