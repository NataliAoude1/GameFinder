import { games } from "./data/games";
import { GameCard } from "./components/GameCard";
import "./app.css";

export function App() {
  return (
    <main>
      <h1>GameFinder</h1>
      <p>--Find your next favorite game--</p>

      <section class="game-list">
        {games.map((game) => (
          <GameCard game={game} />
        ))}
      </section>
    </main>
  );
}
