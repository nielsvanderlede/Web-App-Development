import { useParams } from "react-router-dom";
import "./GameDetail.css";
import { useFetch } from "../../hooks/useFetch";
import { type Game } from "../../types/Game";
import * as gamesApi from "../../api/games";
import styles from "../../components/AddGameForm.module.css"

export default function GameDetailPage() {
    const { id } = useParams();

    const { data: game, loading, error } = useFetch<Game>(() => gamesApi.getById(Number(id)), []);

    if (loading) {
        return <p>Spel laden...</p>;
    }

    if (error || !game) {
        return <p>{error ?? "Spel niet gevonden."}</p>;
    }

    return (
        <>
            <h1 className="game-name">{game.title}</h1>
            <div className="game-information">
                <img className="game-image" src={game.imageUrl} alt="Boardgame Box" />
                <div className="data-and-buttons">
                    <table className="game-table">
                        <tr className="game-table-row">
                            <td className="dark-row"><b>Uitgever</b></td>
                            <td className="dark-row">{game.publisher}</td>
                        </tr>
                        <tr className="game-table-row">
                            <td className="light-row"><b>Jaar</b></td>
                            <td className="light-row">{game.year}</td>
                        </tr>
                        <tr className="game-table-row">
                            <td className="dark-row"><b>Categorie</b></td>
                            <td className="dark-row">{game.categories.join(", ")}</td>
                        </tr>
                        <tr className="game-table-row">
                            <td className="light-row"><b>Aantal Spelers</b></td>
                            <td className="light-row">{game.minPlayers} - {game.maxPlayers}</td>
                        </tr>
                        <tr className="game-table-row">
                            <td className="dark-row"><b>Tijdsduur</b></td>
                            <td className="dark-row">{game.playingTime}</td>
                        </tr>
                    </table>
                    <button className={styles.primaryButton} type="button">Toevoegen aan collectie</button>
                    <button className={styles.primaryButton} type="button">Toevoegen aan verlanglijst</button>
                </div>
            </div>

            <table className="owners">
                <tr className="game-table-row"><th colSpan={3}>Wie heeft dit spel?</th></tr>
                <tr className="game-table-row">
                    <td className="dark-row"><b>Eigenaar</b></td>
                    <td className="dark-row"><button className={styles.primaryButton} type="button">Lenen</button></td>
                    <td className="dark-row"><button className={styles.primaryButton} type="button">Ruilen</button></td>
                </tr>
                <tr className="game-table-row">
                    <td className="light-row"><b>Eigenaar</b></td>
                    <td className="dark-row"><button className={styles.primaryButton} type="button">Lenen</button></td>
                    <td className="dark-row"><button className={styles.primaryButton} type="button">Ruilen</button></td>
                </tr>
            </table>
        </>
    );
}