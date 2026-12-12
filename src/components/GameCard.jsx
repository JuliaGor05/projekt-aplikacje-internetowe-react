export default function GameCard({ game }) {
  return (
    <article className="game-card">
      <img src={game.image} alt={game.alt} className="game-img" />
      <div className="game-info">
        <span className="badge">{game.badge}</span>
        <h3>{game.title}</h3>
        <p className="game-desc">{game.description}</p>
        <div className="game-footer">
          <span className="rating">⭐ {game.rating}</span>
          <a
            href={game.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-link"
          >
            {game.linkText} &rarr;
          </a>
        </div>
      </div>
    </article>
  );
}