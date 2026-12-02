// import { formatTime } from "../utils/format";

// export default function PlayerBar({ current, playing, progress, onTogglePlay, onSeek }) {
//   if (!current) return null;

//   return (
//     <div className="player">
//       <img src={current.album?.cover_small || current.album?.cover_medium || ""} alt="" />
//       <div className="player-track">
//         <strong>{current.title}</strong>
//         <span>{current.artist?.name} · превью 30 сек.</span>
//       </div>
//       <button type="button" className="player-play" onClick={() => onTogglePlay(current)}>
//         {playing ? "Ⅱ" : "▶"}
//       </button>
//       <div className="progress-area">
//         <span>{formatTime(progress)}</span>
//         <input
//           type="range"
//           min="0"
//           max="30"
//           step="0.1"
//           value={Math.min(progress, 30)}
//           onChange={(event) => onSeek(Number(event.target.value))}
//           aria-label="Позиция воспроизведения"
//         />
//         <span>0:30</span>
//       </div>
//     </div>
//   );
// }
import { formatTime } from "../utils/format";

export default function PlayerBar({ t, current, playing, progress, onTogglePlay, onSeek }) {
  if (!current) return null;

  return (
    <div className="player">
      <img src={current.album?.cover_small || current.album?.cover_medium || ""} alt="" />
      <div className="player-track">
        <strong>{current.title}</strong>
        <span>
          {current.artist?.name} · {t.preview30}
        </span>
      </div>
      <button type="button" className="player-play" onClick={() => onTogglePlay(current)}>
        {playing ? "Ⅱ" : "▶"}
      </button>
      <div className="progress-area">
        <span>{formatTime(progress)}</span>
        <input
          type="range"
          min="0"
          max="30"
          step="0.1"
          value={Math.min(progress, 30)}
          onChange={(event) => onSeek(Number(event.target.value))}
          aria-label={t.position}
        />
        <span>0:30</span>
      </div>
    </div>
  );
}