import "../../public/assets/css/game.css";
import { useFetch } from "../hooks/useFetch";
import { toGame, type Game, type GameResponse } from "../types/Game";
import { baseUrl } from "../api/http";
import GameList from "./catalogue/components/GameList";
import styles from "./catalogue/Catalogue.module.css";

export type { Shelf };

export default function Shelf() {
    const { data: games, loading, error } = useFetch<GameResponse[], Game[]>(
        `${baseUrl}/api/games`,
        (raw) => raw.map(toGame),
    );

    if (loading) {
        return <p>Spellen laden...</p>;
    }

    if (error) {
        return <p>{error ?? "Spellen niet gevonden."}</p>;
    }

    return (
        <>
            <main className={styles.gameCatalogueContainer}>
                {loading ? (
                    <div className={styles.loading}><i className="fa-solid fa-spinner fa-spin-pulse"></i> Bezig met ophalen van de spellen</div>
                ) : error ? (
                    <div className={styles.error}><i className="fa-solid fa-exclamation-triangle"></i> Kon de spellen niet ophalen</div>
                ) : (
                    <GameList filteredGames={games!} />
                )}
            </main>
        </>
    );
}