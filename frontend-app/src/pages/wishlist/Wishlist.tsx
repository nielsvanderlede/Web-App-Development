import { useState } from "react";
import "../../../public/assets/css/wishlist.css";
import AddGameForm from "../../components/AddGameForm";
import type { AddGameFormField, AddGameFormValues } from "../../components/AddGameForm";
import WishCard from "./components/WishCard";
import { useFetch } from "../../hooks/useFetch";
import { type Game } from "../../types/Game";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import styles from "../../components/AddGameForm.module.css";
import * as gamesApi from "../../api/games.tsx";
import * as wishesApi from "../../api/wishes";
import { useAuth } from "../../auth/AuthContext";

function WishlistPage() {
    const [addGameIsOpen, setAddGameIsOpen] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);
    const { user } = useAuth();

    const { data: games } = useFetch<Game[]>(
        gamesApi.getAll, []);
    const { data: wishes, loading, error, setData: setWishes } =
        useFetch(() => wishesApi.getWishesByUserId(user!.id), [user?.id]);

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
                { value: String(wishesApi.WishPriority.High), label: "Hoge prioriteit" },
                { value: String(wishesApi.WishPriority.Normal), label: "Middelbare prioriteit" },
                { value: String(wishesApi.WishPriority.Low), label: "Lage prioriteit" },
            ],
        },
        {
            name: "condition",
            label: "Staat",
            options: [
                { value: "", label: "Kies een staat" },
                { value: String(wishesApi.WishCondition.New), label: "Nieuw" },
                { value: String(wishesApi.WishCondition.LikeNew), label: "Zo goed als nieuw" },
                { value: String(wishesApi.WishCondition.Poor), label: "In slechte staat" },
                { value: String(wishesApi.WishCondition.Any), label: "Maakt niet uit" },
            ],
        },
        {
            name: "edition",
            label: "Editie",
            options: [
                { value: "", label: "Kies een editie" },
                { value: String(wishesApi.WishEdition.Dutch), label: "Nederlands" },
                { value: String(wishesApi.WishEdition.English), label: "Engels" },
                { value: String(wishesApi.WishEdition.Any), label: "Maakt niet uit" },
            ],
        },
    ];

    async function addWish(values: AddGameFormValues) {
        const { gameId, priority, condition, edition } = values;
        if (!user) return;
        setSaveError(null);
        try {
            const created = await wishesApi.create({
                userId: user.id,
                gameId: Number(gameId),
                priority: Number(priority) as wishesApi.WishPriority,
                condition: Number(condition) as wishesApi.WishCondition,
                edition: Number(edition) as wishesApi.WishEdition,
            });
            // Toon de wens pas nadat de API hem in de database heeft opgeslagen.
            setWishes((current) => [...(current ?? []), created]);
            setAddGameIsOpen(false);
        } catch (err) {
            setSaveError(err instanceof Error ? err.message : "Wens opslaan mislukt.");
        }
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
            {loading && <p>Wensen laden...</p>}
            {error && <p>{error}</p>}
            {saveError && <p>{saveError}</p>}
            <p className="wishlist-count">{wishes?.length ?? 0} open wensen</p>

            <div className="wish-grid">
                {/* rendering of wishcards */}
                {(wishes ?? []).map((wish) => (
                    <WishCard key={wish.id} {...wish} />
                ))}
            </div>
        </section>
    );
}

export default WishlistPage;
