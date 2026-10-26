import { useState } from "react";
import "../../../public/assets/css/wishlist.css";
import AddGameForm from "../../components/AddGameForm";
import type { AddGameFormValues } from "../../components/AddGameForm";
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

const wishlistFields = [
    {
        name: "game",
        label: "Spel",
        options: [
            { value: "", label: "Kies een spel uit de catalogus" },
            { value: "testspel", label: "testspel" },
            { value: "testspel2", label: "testspel2" },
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

function WishlistPage() {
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

    function addWish(values: AddGameFormValues) {
        const { game: title, priority, condition, edition } = values;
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
                {wishes.map((wish) => (
                    <WishCard key={wish.id} {...wish} />
                ))}
            </div>
        </section>
    );
}

export default WishlistPage;
