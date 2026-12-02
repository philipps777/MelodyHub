// export default function TrackCard({ track, saved, active, onPlay, onToggleFavorite }) {
//   return (
//     <article className="track-card">
//       <div className="cover-wrap">
//         <img src={track.album?.cover_medium || track.album?.cover || ""} alt="" loading="lazy" />
//         <button
//           type="button"
//           className="play-button"
//           onClick={() => onPlay(track)}
//           aria-label={active ? "Пауза" : "Прослушать превью"}
//         >
//           {active ? "Ⅱ" : "▶"}
//         </button>
//         <button
//           type="button"
//           className={`favorite-button ${saved ? "saved" : ""}`}
//           onClick={() => onToggleFavorite(track)}
//           aria-label={saved ? "Убрать из избранного" : "В избранное"}
//         >
//           {saved ? "♥" : "♡"}
//         </button>
//       </div>
//       <div className="track-info">
//         <strong title={track.title}>{track.title}</strong>
//         <span title={track.artist?.name}>{track.artist?.name || "Неизвестный исполнитель"}</span>
//       </div>
//     </article>
//   );
// }
export default function TrackCard({ t, track, saved, active, onPlay, onToggleFavorite }) {
  return (
    <article className="track-card">
      <div className="cover-wrap">
        <img src={track.album?.cover_medium || track.album?.cover || ""} alt="" loading="lazy" />
        <button
          type="button"
          className="play-button"
          onClick={() => onPlay(track)}
          aria-label={active ? t.pause : t.preview}
        >
          {active ? "Ⅱ" : "▶"}
        </button>
        <button
          type="button"
          className={`favorite-button ${saved ? "saved" : ""}`}
          onClick={() => onToggleFavorite(track)}
          aria-label={saved ? t.removeFavorite : t.addFavorite}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>
      <div className="track-info">
        <strong title={track.title}>{track.title}</strong>
        <span title={track.artist?.name}>{track.artist?.name || t.unknownArtist}</span>
      </div>
    </article>
  );
}