import { useState } from "react";
import "../../../public/assets/css/wishlist.css";
import AddGameForm from "../../components/AddGameForm";
import type { AddGameFormField, AddGameFormValues } from "../../components/AddGameForm";
import WishCard from "./components/WishCard";
import { useFetch } from "../../hooks/useFetch";
import { toGame, type Game, type GameResponse } from "../../types/Game";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import styles from "../../components/AddGameForm.module.css";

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
    const [addGameIsOpen, setAddGameIsOpen] = useState(false);

    // The catalogue games, and the wishes added with the form.
    const { data: games } = useFetch<GameResponse[], Game[]>(
        "/games.json",
        (raw) => raw.map(toGame),
    );
    const [addedWishes, setAddedWishes] = useState<Wish[]>([]);

    // Two example wishes built from the catalogue, until wishes come from the backend.
    const exampleWishes: Wish[] = games
        ? [
            {
                id: 1,
                title: games[0].title,
                priority: "high",
                priorityText: "Hoge prioriteit",
                condition: "Nieuw",
                edition: "Nederlands",
                offers: 2,
                imageUrl: games[0].imageUrl,
            },
            {
                id: 3,
                title: games[2].title,
                priority: "low",
                priorityText: "Lage prioriteit",
                condition: "Zo goed als nieuw",
                edition: "Engels",
                offers: 2,
                imageUrl: games[2].imageUrl,
            },
        ]
        : [];
    const wishes = [...exampleWishes, ...addedWishes];

    const wishlistFields: AddGameFormField[] = [
        {
            name: "gameId",
            label: "Spel",
            options: [
                { value: "", label: "Kies een spel uit de catalogus" },
                ...(games ?? []).map((game) => ({ value: game.id, label: game.title })),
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
        const game = (games ?? []).find((item) => item.id === gameId);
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

        setAddedWishes([...addedWishes, newWish]);
    }

    return (
        <section className="wishlist-page">
            <AddingForms heading="Mijn verlanglijst" description="Laat andere leden weten welke spellen je zoekt.">
                <button
                    className={styles.primaryButton}
                    type="button"
                    onClick={() => { setAddGameIsOpen(!addGameIsOpen); }}
                    aria-expanded={addGameIsOpen}
                >
                    Voeg spel toe
                </button>
                <AddGameForm
                    fields={wishlistFields}
                    isOpen={addGameIsOpen}
                    onAdd={addWish}
                />
            </AddingForms>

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
