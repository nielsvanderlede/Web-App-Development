import { useEffect, useState } from "react";
import "../../../public/assets/css/wishlist.css";
import AddGameForm from "../../components/AddGameForm";
import type { AddGameFormField, AddGameFormValues } from "../../components/AddGameForm";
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

    const wishlistFields: AddGameFormField[] = [
        {
            name: "gameId",
            label: "Spel",
            options: [
                { value: "", label: "Kies een spel uit de catalogus" },
                ...games.map((game) => ({ value: game.id, label: game.title })),
            ],
        },
        {
            name: "priority",
            label: "Prioriteit",
            options: [
                { value: "", label: "Kies een prioriteit" },
                { value: "high", label: "Hoge prioriteit" },
                { value: "normal", label: "Middelbare prioriteit" },
                { value: "low", label: "Lage prioriteit" },
            ],
        },
        {
            name: "condition",
            label: "Staat",
            options: [
                { value: "", label: "Kies een staat" },
                { value: "Nieuw", label: "Nieuw" },
                { value: "Zo goed als nieuw", label: "Zo goed als nieuw" },
                { value: "In slechte staat", label: "In slechte staat" },
                { value: "Maakt niet uit", label: "Maakt niet uit" },
            ],
        },
        {
            name: "edition",
            label: "Editie",
            options: [
                { value: "", label: "Kies een editie" },
                { value: "Nederlands", label: "Nederlands" },
                { value: "Engels", label: "Engels" },
                { value: "Maakt niet uit", label: "Maakt niet uit" },
            ],
        },
    ];

    function addWish(values: AddGameFormValues) {
        const { gameId, priority, condition, edition } = values;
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
    }

    return (
        <section className="wishlist-page">
            <AddGameForm
                heading="Mijn verlanglijst"
                description="Laat andere leden weten welke spellen je zoekt."
                fields={wishlistFields}
                onAdd={addWish}
            />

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
