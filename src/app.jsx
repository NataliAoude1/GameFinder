import { useState } from "preact/hooks";
import { games } from "./data/games";
import { GameCard } from "./components/GameCard";
import "./app.css";

export function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main>
      <header>
        <h1>GameFinder</h1>
        <p>--Find your next favorite game--</p>

        <div class="search-container">
          <input
            type="text"
            placeholder="search.."
            value={searchTerm}
            onInput={(event) => setSearchTerm(event.target.value)}
          />
        </div>
      </header>

      <section class="game-list">
        {filteredGames.length > 0 ? (
          filteredGames.map((game) => (
            <GameCard game={game} />
          ))
        ) : (
          <p>not found..</p>

        )}
      </section>
    </main>
  );
}
