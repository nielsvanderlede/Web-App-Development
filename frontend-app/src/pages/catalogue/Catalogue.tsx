import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Game } from "../game";
import TitleHeader from "../../components/TitleHeader";
import Button from "../../components/Button";
import SearchBar from "./components/SearchBar";
import Tabs from "../../components/Tabs";
import GameList from "./components/GameList";
import AddGameModal from "./components/AddGameModal";
import styles from "./Catalogue.module.css";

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

export default function Catalogue() {
    const navigate = useNavigate();

    const [games, setGames] = useState<Game[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<Category>("Alle");
    const [searchQuery, setSearchQuery] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    const filteredGames = games.filter((game) => {
        const matchesCategory =
            selectedCategory === "Alle" ||
            game.categories?.includes(selectedCategory);
        const matchesSearch =
            !searchQuery ||
            game.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    useEffect(() => {
        fetch("/games.json")
            .then(res => res.json())
            .then(data => setGames(data));
    }, []);

    function handleRedirect(id: string) {
        navigate(`/game/${id}`);
    }

    function handleAddGame(newGame: Game) {
        setGames((prevGames) => [newGame, ...prevGames]);
    }

    return (
        <>
            <TitleHeader
                title="Spelcatalogus"
                subtitle={`${games.length} spellen in de database`}
            >
                <Button
                    text="+ Spel toevoegen"
                    size="lg"
                    onClick={() => setIsModalOpen(true)}
                />
            </TitleHeader>

            <SearchBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
            />
            <div className={styles.tabsWrapper}>
                <Tabs<Category>
                    tabs={CATEGORIES}
                    activeTab={selectedCategory}
                    onChange={setSelectedCategory}
                />
            </div>

            <main className={styles.gameCatalogueContainer}>
                <GameList filteredGames={filteredGames} handleRedirect={handleRedirect} />
            </main>

            <AddGameModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAddGame={handleAddGame}
                categories={CATEGORIES}
            />
        </>
    );
}