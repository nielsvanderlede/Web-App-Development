import { useEffect, useState } from "react";
import "../../../public/assets/css/wishlist.css";
import WishlistForm from "./components/WishlistForm";
import WishCard from "./components/WishCard";

type Wish = {
    id: number;
    title: string;
    priority: string;
    priorityText: string;
    condition: string;
    edition: string;
    offers: number;
    imageUrl: string;
};

type Game = {
    id: string;
    title: string;
    imageUrl: string;
};

function WishlistPage() {
    // State for the form, catalogue games and wishlist cards.
    const [isAddFormOpen, setIsAddFormOpen] = useState(false);
    const [games, setGames] = useState<Game[]>([]);
    const [wishes, setWishes] = useState<Wish[]>([]);

    useEffect(() => {
        // Load the catalogue once when this page opens.
        fetch("/games.json")
            .then((response) => response.json())
            .then((data: Game[]) => {
                setGames(data);
                setWishes([
                    {
                        id: 1,
                        title: data[0].title,
                        priority: "high",
                        priorityText: "Hoge prioriteit",
                        condition: "Nieuw",
                        edition: "Nederlands",
                        offers: 2,
                        imageUrl: data[0].imageUrl,
                    },
                    {
                        id: 3,
                        title: data[2].title,
                        priority: "low",
                        priorityText: "Lage prioriteit",
                        condition: "Zo goed als nieuw",
                        edition: "Engels",
                        offers: 2,
                        imageUrl: data[2].imageUrl,
                    },
                ]);
            });
    }, []);

    function addWish(gameId: string, priority: string, condition: string, edition: string) {
        // The form sends an id, so find the full game here.
        const game = games.find((item) => item.id === gameId);
        if (!game) {
            return;
        }

        const priorityText =
            priority === "high"
                ? "Hoge prioriteit"
                : priority === "normal"
                    ? "Middelbare prioriteit"
                    : "Lage prioriteit";

        const newWish: Wish = {
            id: Date.now(),
            title: game.title,
            priority,
            priorityText,
            condition,
            edition,
            offers: 0,
            imageUrl: game.imageUrl,
        };

        setWishes([...wishes, newWish]);
        setIsAddFormOpen(false);
    }

    return (
        <section className="wishlist-page">
            <header className="page-header">
                <div>
                    <h1>Mijn verlanglijst</h1>
                    <p>Laat andere leden weten welke spellen je zoekt.</p>
                </div>
                <button
                    className="primary-button"
                    type="button"
                    onClick={() => setIsAddFormOpen(!isAddFormOpen)}
                >
                    Spel toevoegen
                </button>
            </header>

            {isAddFormOpen && (
                <WishlistForm games={games} onAdd={addWish} />
            )}

            <h2>Mijn wensen</h2>
            <p className="wishlist-count">{wishes.length} open wensen</p>

            <div className="wish-grid">
                {/* rendering of wishcards */}
                {wishes.map((wish) => (
                    <WishCard key={wish.id} {...wish} />
                ))}
            </div>
        </section>
    );
}

export default WishlistPage;
