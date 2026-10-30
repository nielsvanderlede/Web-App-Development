import { useNavigate } from "react-router-dom";
import "../../public/assets/css/catalogue.css";
import { Input } from "../components/Input/Input";
import Card, { CardContent, CardDescription, CardHeader, CardImage, CardTitle } from "../components/features/card";
import { useEffect, useState } from "react";
import Badge from '../components/Badge'
type Game = {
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
import Button from "../components/Button";

function Catalogue() {
    const navigate = useNavigate();
    const [games, setGames] = useState<Game[]>([]);

    useEffect(() => {
        fetch('/games.json')
            .then(response => response.json())
            .then(data => setGames(data));
    }, []);

    function handleRedirect(id: string) {
        navigate(`/game/${id}`)
    }

    return (
        <>
            <header className="title-header">
                <div className="title-header-left">
                    <h1>Spelcatalogus</h1>
                    <p>8 spellen in de database</p>
                </div>
                <div className="title-header-right">
                    <Button text="+ Spel toevoegen" navigateTo="" size="lg"/>
                </div>
            </header>
            <div className="filter-bar">
                <div className="search-bar">
                    <Input type="text" placeholder="Zoek op titel..."/>
                </div>
            </div>
            <div className="filter-cards">
                <Badge text="Alle" color="success"/>
                <Badge text="Strategie" color="success"/>
                <Badge text="Familie" color="success"/>
                <Badge text="Engine-building" color="success"/>
                <Badge text="Coöperatief" color="success"/>
                <Badge text="Kaartdraft" color="success"/>
                <Badge text="Abstract" color="success"/>
                <Badge text="Worker Placement" color="success"/>
                <Badge text="Asymmetrisch" color="success"/>
            </div>

            <button ></button>
            <main className="game-catalogue-container">
                {games.map(game => (
                    <Card hoverable={true} onClick={() => handleRedirect(game.id)}>
                        <CardImage
                            src={game.imageUrl}
                            alt={game.title}
                            badge={game.categories.join(', ')}
                        />
                        <CardHeader>
                            <CardTitle>{game.title}</CardTitle>
                            <CardDescription>{game.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="game-catalogue-item-details">
                                <span className="game-catalogue-players">
                                    <i className="fa-solid fa-user"></i>
                                    {game.minPlayers}-{game.maxPlayers}
                                </span>
                                <span className="game-catalogue-playing-time">
                                    <i className="fa-solid fa-clock"></i>
                                    {game.playingTime}
                                </span>
                                <div className="game-catalogue-stars-container">
                                    {[...Array(game.rating)].map((_, i) => (
                                        <i key={i} className="fa-solid fa-star"></i>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </main>
        </>
    );
}

export default Catalogue;