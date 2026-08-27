export function GameCard({ game }) {
    return (
        <article class="game-card">
            <img src={game.image} alt={game.title} />

            <h2>{game.title}</h2>

            <div class="game-card-header">
                <span class="game-genre">{game.genre}</span>
                <span class="game-year">{game.year}</span>
                <span class="game-rating">{game.rating}</span>
            </div>



        </article>
    );
}