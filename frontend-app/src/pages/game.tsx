import { useNavigate } from "react-router-dom";
import "../../public/assets/css/game.css";
import Button from "../components/Button";
import { useEffect, useState } from "react";

export type Game = {
    id: string;
    title: string;
    description: string;
    categories: string[];
    imageUrl: string;
    minPlayers: number;
    maxPlayers: number;
    playingTime: string;
    rating: number;
}

export default function Game() {
    const navigate = useNavigate();
    const [games, setGames] = useState<Game[]>([]);

    useEffect(() => {
        fetch('/games.json')
            .then(response => response.json())
            .then(data => setGames(data));
    }, []);

    return (
        <>
            <h1 className="game-name">Spelnaam</h1>
            <div className="game-information">
                <img className="game-image" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.oD4XDWvYQ4xiIuehCuNlBwHaGJ%3Fr%3D0%26pid%3DApi&f=1&ipt=88e296e4ed09acee75f52b6f4044036d1478177722e855c9ffc00416eaa153bc&ipo=images" alt="Boardgame Box" />
                <div className="data-and-buttons">
                    <table className="game-table">
                        <tr className="game-table-row">
                            <td className="dark-row"><b>Uitgever</b></td>
                            <td className="dark-row">Uitgever</td>
                        </tr>
                        <tr className="game-table-row">
                            <td className="light-row"><b>Jaar</b></td>
                            <td className="light-row">Jaar</td>
                        </tr>
                        <tr className="game-table-row">
                            <td className="dark-row"><b>Categorie</b></td>
                            <td className="dark-row">Categorie</td>
                        </tr>
                        <tr className="game-table-row">
                            <td className="light-row"><b>Aantal Spelers</b></td>
                            <td className="light-row">Aantal Spelers</td>
                        </tr>
                        <tr className="game-table-row">
                            <td className="dark-row"><b>Tijdsduur</b></td>
                            <td className="dark-row">Tijdsduur</td>
                        </tr>
                    </table>
                    <Button text="Toevoegen aan collectie" navigateTo="" size="lg"/>
                    <Button text="Toevoegen aan verlanglijst" navigateTo="" size="lg"/>
                </div>
            </div>

            <table className="owners">
                <tr className="game-table-row"><th colSpan={3}>Wie heeft dit spel?</th></tr>
                <tr className="game-table-row">
                    <td className="dark-row"><b>Eigenaar</b></td>
                    <td className="dark-row"><Button text="Lenen" navigateTo="" size="sm"/></td>
                    <td className="dark-row"><Button text="Ruilen" navigateTo="" size="sm"/></td>
                </tr>
                <tr className="game-table-row">
                    <td className="light-row"><b>Eigenaar</b></td>
                    <td className="dark-row"><Button text="Lenen" navigateTo="" size="sm"/></td>
                    <td className="dark-row"><Button text="Ruilen" navigateTo="" size="sm"/></td>
                </tr>
            </table>
        </>
    );
}