import { useParams, Navigate } from "react-router-dom";
import { useParams } from "react-router";
import "../../public/assets/css/game.css";
import Button from "../components/Button";
import { useFetch } from "../hooks/useFetch";
import { toGame, type Game, type GameResponse } from "../types/Game";

export default function GamePage() {
    const { id } = useParams();
    const { data: games, loading, error } = useFetch<GameResponse[], Game[]>(
        "/games.json",
        (raw) => raw.map(toGame),
    );

export default function Game() {
    const {id} = useParams();
    const [games, setGames] = useState<Game[]>([]);
    const [game, setGame] = useState<Game>();

    useEffect(() => {
        fetch('/games.json')
            .then(response => response.json())
            .then(data => setGames(data));
    }, []);

    useEffect(() => {
        games.forEach((game: Game) => {
            console.log(game)
            if (game.id == id) {
                // console.log(id)
                setGame(game);
            }
        })
    }, [id, games])
    if (loading) {
        return <p>Spel laden...</p>;
    }

    // games.json is one list, so we pick the game out of it here, during render.
    // That way it stays correct when the id in the URL changes.
    const game = games?.find((item) => item.id === id);

    if (game === null) {
        return <Navigate to="/404" replace />;
    if (error || !game) {
        return <p>{error ?? "Spel niet gevonden."}</p>;
    }

        return (
            <>
                <h1 className="game-name">{game.title}</h1>
                <div className="game-information">
                    <img className="game-image" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.oD4XDWvYQ4xiIuehCuNlBwHaGJ%3Fr%3D0%26pid%3DApi&f=1&ipt=88e296e4ed09acee75f52b6f4044036d1478177722e855c9ffc00416eaa153bc&ipo=images" alt="Boardgame Box" />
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
                        <Button text="Toevoegen aan collectie" navigateTo="" size="lg" />
                        <Button text="Toevoegen aan verlanglijst" navigateTo="" size="lg" />
                    </div>
                </div>

                <table className="owners">
                    <tr className="game-table-row"><th colSpan={3}>Wie heeft dit spel?</th></tr>
                    <tr className="game-table-row">
                        <td className="dark-row"><b>Eigenaar</b></td>
                        <td className="dark-row"><Button text="Lenen" navigateTo="" size="sm" /></td>
                        <td className="dark-row"><Button text="Ruilen" navigateTo="" size="sm" /></td>
                    </tr>
                    <tr className="game-table-row">
                        <td className="light-row"><b>Eigenaar</b></td>
                        <td className="dark-row"><Button text="Lenen" navigateTo="" size="sm" /></td>
                        <td className="dark-row"><Button text="Ruilen" navigateTo="" size="sm" /></td>
                    </tr>
                </table>
            </>
        );
    }