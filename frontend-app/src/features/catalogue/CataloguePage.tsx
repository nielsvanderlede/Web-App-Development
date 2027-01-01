import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Game, GameInput } from "../../types/Game";
import TitleHeader from "../../components/TitleHeader";
import Button from "../../components/Button";
import SearchBar from "./SearchBar";
import Tabs from "../../components/Tabs";
import GameList from "./GameList";
import AddGameModal from "./AddGameModal";
import styles from "./Catalogue.module.css";
import { useFetch } from "../../hooks/useFetch";
import * as gamesApi from "../../api/games";
import { useAuth } from "../../auth/useAuth";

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

export default function CataloguePage() {
    const navigate = useNavigate();
    const { user } = useAuth();
    // Alleen een manager beheert de catalogus. Verbergen is geen beveiliging:
    // de API geeft een lid 403 op POST/PUT/DELETE /api/games.
    const isManager = user?.role === "manager";

    const { data, loading, error, setData } = useFetch<Game[]>(gamesApi.getAll, []);

    const games = data ?? [];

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

    function handleRedirect(id: string) {
        navigate(`/game/${id}`);
    }

    // Errors are rethrown on purpose: AddGameModal shows them next to the fields.
    async function handleAddGame(newGame: GameInput) {
        const created = await gamesApi.create(newGame);
        setData((prev) => [...(prev ?? []), created]);
        return created;
    }

    return (
        <>
            <TitleHeader
                title="Spelcatalogus"
                subtitle={`${games.length} spellen in de database`}
            >
                {isManager && (
                    <Button
                        text="+ Spel toevoegen"
                        size="lg"
                        onClick={() => setIsModalOpen(true)}
                    />
                )}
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
                {loading ? (
                    <div className={styles.loading}><i className="fa-solid fa-spinner fa-spin-pulse"></i> Bezig met ophalen van de spellen</div>
                ) : error ? (
                    <div className={styles.error}><i className="fa-solid fa-exclamation-triangle"></i> Kon de spellen niet ophalen</div>
                ) : (
                    <GameList filteredGames={filteredGames} handleRedirect={handleRedirect} />
                )}
            </main>

            <AddGameModal
                isOpen={isManager && isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAddGame={handleAddGame}
                categories={CATEGORIES}
            />
        </>
    );
}