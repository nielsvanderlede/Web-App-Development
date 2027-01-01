import GameRating from "../../components/GameRating";
import type { Game } from "../../types/Game";
import styles from "./Dashboard.module.css";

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

            <div className={styles.rating}>
                <GameRating average={game.averageRating} />
            </div>
        </div>
    );
}

export default PopularGameItem;
