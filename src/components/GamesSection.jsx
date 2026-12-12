import { useState } from 'react';
import GameCard from './GameCard';

export default function GamesSection({ games }) {
  const [selectedCategory, setSelectedCategory] = useState('Wszystkie');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['Wszystkie', 'RPG', 'Wyścigi', 'Horror', 'Akcja', 'MOBA'];

  const filteredGames = games.filter((game) => {
    const matchesCategory =
      selectedCategory === 'Wszystkie' || game.category === selectedCategory;
    const matchesSearch = game.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="games" className="games-section container">
      <h2 className="section-title">Gry, do Których Chętnie Wracam</h2>
      <p className="section-subtitle">
        Filtruj po gatunku lub wyszukaj konkretny tytuł
      </p>

      <div className="filter-controls">
        <input
          type="text"
          className="search-input"
          placeholder="Szukaj gry po nazwie..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredGames.length > 0 ? (
        <div className="games-grid">
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <p className="no-results">
          Brak gier spełniających kryteria wyszukiwania.
        </p>
      )}
    </section>
  );
}