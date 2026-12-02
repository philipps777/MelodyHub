// import TrackCard from "./TrackCard";

// export default function TrackGrid({
//   tracks,
//   favorites,
//   current,
//   playing,
//   loading,
//   error,
//   isFavorites,
//   onRetry,
//   onPlay,
//   onToggleFavorite,
// }) {
//   if (error) {
//     return (
//       <div className="message error">
//         {error}{" "}
//         <button type="button" onClick={onRetry}>
//           Повторить
//         </button>
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="loading">
//         Подбираем музыку<span> · · ·</span>
//       </div>
//     );
//   }

//   if (!tracks.length) {
//     return (
//       <div className="empty-state">
//         <span>♫</span>
//         <h3>{isFavorites ? "Здесь пока тихо" : "Ничего не найдено"}</h3>
//         <p>
//           {isFavorites
//             ? "Нажми на сердечко у трека, чтобы сохранить его."
//             : "Попробуй изменить запрос или поискать другого исполнителя."}
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="track-grid">
//       {tracks.map((track) => {
//         const saved = favorites.some((item) => item.id === track.id);
//         const active = current?.id === track.id && playing;
//         return (
//           <TrackCard
//             key={track.id}
//             track={track}
//             saved={saved}
//             active={active}
//             onPlay={onPlay}
//             onToggleFavorite={onToggleFavorite}
//           />
//         );
//       })}
//     </div>
//   );
// }

import TrackCard from "./TrackCard";

export default function TrackGrid({
  t,
  tracks,
  favorites,
  current,
  playing,
  loading,
  error,
  isFavorites,
  onRetry,
  onPlay,
  onToggleFavorite,
}) {
  if (error) {
    return (
      <div className="message error">
        {error}{" "}
        <button type="button" onClick={onRetry}>
          {t.retry}
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="loading">
        {t.loading}
        <span> · · ·</span>
      </div>
    );
  }

  if (!tracks.length) {
    return (
      <div className="empty-state">
        <span>♫</span>
        <h3>{isFavorites ? t.quiet : t.nothing}</h3>
        <p>{isFavorites ? t.quietText : t.nothingText}</p>
      </div>
    );
  }

  return (
    <div className="track-grid">
      {tracks.map((track) => {
        const saved = favorites.some((item) => item.id === track.id);
        const active = current?.id === track.id && playing;
        return (
          <TrackCard
            key={track.id}
            t={t}
            track={track}
            saved={saved}
            active={active}
            onPlay={onPlay}
            onToggleFavorite={onToggleFavorite}
          />
        );
      })}
    </div>
  );
}