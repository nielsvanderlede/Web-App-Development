import { useNavigate } from "react-router-dom";
import "../../public/assets/css/catalogue.css";
import { Input } from "../components/Input/Input";
import Card, { CardContent, CardDescription, CardHeader, CardImage, CardTitle } from "../components/features/card";
import { useState } from "react";
import Button from "../components/Button";
import Tabs from "../components/Tabs";
import { useFetch } from "../hooks/useFetch";
import { toGame, type Game, type GameResponse } from "../types/Game";

const CATEGORIES = [
    "Alle",
    "Strategie",
    "Familie",
    "Engine-building",
    "Coöperatief",
    "Kaartdraft",
    "Abstract",
    "Worker Placement",
    "Asymmetrisch",
] as const;

type Category = (typeof CATEGORIES)[number];

function Catalogue() {
    const navigate = useNavigate();
    const { data: games, loading, error } = useFetch<GameResponse[], Game[]>(
        "/games.json",
        (raw) => raw.map(toGame),
    );
    const [selectedCategory, setSelectedCategory] = useState<Category>("Alle");
    const [searchQuery, setSearchQuery] = useState("");

    function handleRedirect(id: string) {
        navigate(`/game/${id}`);
    }

    if (loading) {
        return <p>Spellen laden...</p>;
    }

    if (error || !games) {
        return <p>{error ?? "Geen spellen gevonden."}</p>;
    }

    const filteredGames = games.filter((game) => {
        const matchesCategory =
            selectedCategory === "Alle" ||
            game.categories?.includes(selectedCategory);
        const matchesSearch =
            !searchQuery ||
            game.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <>
            <header className="title-header">
                <div className="title-header-left">
                    <h1>Spelcatalogus</h1>
                    <p>{games.length} spellen in de database</p>
                </div>
                <div className="title-header-right">
                    <Button text="+ Spel toevoegen" navigateTo="" size="lg" />
                </div>
            </header>
            <div className="filter-bar">
                <div className="search-bar">
                    <Input
                        className=""
                        type="text"
                        placeholder="Zoek op titel..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>
            <div style={{ margin: "14px 0" }}>
                <Tabs<Category>
                    tabs={CATEGORIES}
                    activeTab={selectedCategory}
                    onChange={setSelectedCategory}
                />
            </div>

            <main className="game-catalogue-container">
                {filteredGames.map(game => (
                    <Card key={game.id} hoverable={true} onClick={() => handleRedirect(game.id)}>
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