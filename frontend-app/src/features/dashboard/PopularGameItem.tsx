import type { Game } from "../../types/Game";
import styles from "./Dashboard.module.css";

const MAX_RATING = 5;

type PopularGameItemProps = {
    game: Game;
};

function PopularGameItem({ game }: PopularGameItemProps) {
    return (
        <div className={styles.item}>
            <img className={styles.itemImage} src={game.imageUrl} alt={game.title} />

            <div className={styles.itemInfo}>
                <h5>{game.title}</h5>
                <p>{game.minPlayers} tot {game.maxPlayers} spelers | {game.playingTime} min</p>
            </div>

            {/* Gevulde sterren voor de beoordeling, lege sterren voor de rest */}
            <p className={styles.rating} aria-label={`${game.rating} van ${MAX_RATING} sterren`}>
                {Array.from({ length: MAX_RATING }, (_, index) => (
                    <i
                        key={index}
                        className={`${index < game.rating ? "fa-solid" : "fa-regular"} fa-star fa-2xs`}
                        aria-hidden="true"
                    ></i>
                ))}
            </p>
        </div>
    );
}

export default PopularGameItem;
