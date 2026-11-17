import "../../public/assets/css/game.css";
import { useFetch } from "../hooks/useFetch";
import { toGame, type Game, type GameResponse } from "../types/Game";
import { baseUrl } from "../api/http";
import GameList from "./catalogue/components/GameList";
import styles from "./catalogue/Catalogue.module.css";
import TitleHeader from "../components/TitleHeader";
import { useParams } from "react-router-dom";
import { toShelf, type ShelfResponse, type Shelf } from "../types/Shelf";

export type { Shelf };

export default function Shelf() {
    const { id } = useParams();

    const { data: games, loading: loadingGames, error: gamesError } = useFetch<GameResponse[], Game[]>(
        `${baseUrl}/api/games`,
        (raw) => raw.map(toGame),
    );

    const { data: shelf, loading: loadingShelf, error: shelfError } = useFetch<ShelfResponse, Shelf>(
        `${baseUrl}/api/shelves/${id}`,
        toShelf
    );

    if (loadingShelf) {
        return <p>Plank laden...</p>
    }

    if (shelfError) {
        return <p>{shelfError ?? "Plank niet gevonden."}</p>;
    }

    if (shelf == null) {
        return <p>Plank niet gevonden</p>
    }

    if (loadingGames) {
        return <p>Spellen laden...</p>;
    }

    if (gamesError) {
        return <p>{gamesError ?? "Spellen niet gevonden."}</p>;
    }

    if (games == null) {
        return <p>Spellen niet gevonden</p>
    }

    return (
        <>
            <TitleHeader title={shelf!.title} />
            <main className={styles.gameCatalogueContainer}>
                {loadingGames ? (
                    <div className={styles.loading}><i className="fa-solid fa-spinner fa-spin-pulse"></i> Bezig met ophalen van de spellen</div>
                ) : gamesError ? (
                    <div className={styles.error}><i className="fa-solid fa-exclamation-triangle"></i> Kon de spellen niet ophalen</div>
                ) : (
                    <GameList filteredGames={games!} />
                )}
            </main>
        </>
    );
}