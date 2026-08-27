export function GameCard({ game }) {
    return (
        <article class="game-card">
            <h2>{game.title}</h2>
            <p>Genre: {game.genre}</p>
            <p>Rating: {game.rating}</p>
            <p>Released: {game.year}</p>
        </article>
    );
}