import { useState } from "react";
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

function WishlistPage() {
    const [isAddFormOpen, setIsAddFormOpen] = useState(false);
    const [wishes, setWishes] = useState<Wish[]>([
        {
            id: 1,
            title: "testspel",
            priority: "high",
            priorityText: "Hoge prioriteit",
            condition: "Nieuw",
            edition: "Nederlands",
            offers: 2,
            imageUrl: "/assets/images/games/catan.jpg",
        },
        {
            id: 2,
            title: "testspel2",
            priority: "low",
            priorityText: "Lage prioriteit",
            condition: "Zo goed als nieuw",
            edition: "Engels",
            offers: 1,
            imageUrl: "/assets/images/games/ticket-to-ride.jpg",
        },
    ]);

    function addWish(title: string, priority: string, condition: string, edition: string) {
        const priorityText =
            priority === "high"
                ? "Hoge prioriteit"
                : priority === "normal"
                    ? "Middelbare prioriteit"
                    : "Lage prioriteit";

        const newWish: Wish = {
            id: Date.now(),
            title,
            priority,
            priorityText,
            condition,
            edition,
            offers: 0,
            imageUrl:
                title === "testspel2"
                    ? "/assets/images/games/ticket-to-ride.jpg"
                    : "/assets/images/games/catan.jpg",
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

            {isAddFormOpen && <WishlistForm onAdd={addWish} />}

            <h2>Mijn wensen</h2>
            <p className="wishlist-count">{wishes.length} open wensen</p>

            <div className="wish-grid">
                {wishes.map((wish) => (
                    <WishCard key={wish.id} {...wish} />
                ))}
            </div>
        </section>
    );
}

export default WishlistPage;
