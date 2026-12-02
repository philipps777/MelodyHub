export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">ТВОЯ МУЗЫКА · ТВОЁ НАСТРОЕНИЕ</span>
        <h1>
          Включай своё
          <br />
          <span>настроение.</span>
        </h1>
        <p>Открывай новые треки, сохраняй любимые и слушай короткие превью.</p>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="disc">
          <div className="disc-center">♫</div>
        </div>
        <span className="spark spark-one">✦</span>
        <span className="spark spark-two">♪</span>
      </div>
    </section>
  );
}